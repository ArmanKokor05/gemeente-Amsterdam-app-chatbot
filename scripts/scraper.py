import asyncio
import httpx
from crawl4ai import AsyncWebCrawler, CrawlerRunConfig, CacheMode
from crawl4ai.deep_crawling import BFSDeepCrawlStrategy
from supabase import create_client

SUPABASE_URL = ""
SUPABASE_KEY = ""
MISTRAL_API_KEY = ""

supabase = create_client(SUPABASE_URL, SUPABASE_KEY)

async def get_embedding(text: str) -> list:
    async with httpx.AsyncClient() as client:
        response = await client.post(
            "https://api.mistral.ai/v1/embeddings",
            headers={"Authorization": f"Bearer {MISTRAL_API_KEY}"},
            json={"model": "mistral-embed", "input": [text]}
        )
        return response.json()["data"][0]["embedding"]

def chunk_text(text: str, chunk_size: int = 500) -> list:
    words = text.split()
    chunks = []
    for i in range(0, len(words), chunk_size):
        chunk = " ".join(words[i:i + chunk_size])
        if chunk.strip():
            chunks.append(chunk)
    return chunks

async def main():
    config = CrawlerRunConfig(
        cache_mode=CacheMode.BYPASS,
        deep_crawl_strategy=BFSDeepCrawlStrategy(
            max_depth=3,
            max_pages=5000,
        ),
        verbose=True
    )

    async with AsyncWebCrawler() as crawler:
        results = await crawler.arun(
            url="https://www.amsterdam.nl",
            config=config
        )

        for result in results:
            # Alleen amsterdam.nl paginas
            if not result.success or not result.markdown:
                continue
            if "amsterdam.nl" not in result.url:
                print(f"Overgeslagen (extern): {result.url}")
                continue

            print(f"Verwerken: {result.url}")
            chunks = chunk_text(result.markdown)

            for i, chunk in enumerate(chunks):
                # Sla lege of te korte chunks over
                if len(chunk.strip()) < 50:
                    continue
                try:
                    embedding = await get_embedding(chunk)
                    if not embedding:
                        continue
                    supabase.table("documents").insert({
                        "content": chunk,
                        "url": result.url,
                        "embedding": embedding
                    }).execute()
                    print(f"  Chunk {i+1}/{len(chunks)} opgeslagen")
                except Exception as e:
                    print(f"  Fout bij chunk: {e}")

            await asyncio.sleep(0.5)

if __name__ == "__main__":
    asyncio.run(main())