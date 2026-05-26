import InfoScreen from '../components/InfoScreen';

export default function AfvalwijzerScreen() {
  return (
    <InfoScreen
      title="Afvalwijzer"
      query="afval ophalen amsterdam afvalwijzer restafval grofvuil"
      officialLink="https://www.amsterdam.nl/afval/"
      officialLinkLabel="Bekijk op amsterdam.nl"
    />
  );
}