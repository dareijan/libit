
import "./App.css";
import viimeksipaivitetty from './tiedot/viimeksipaivitetty.json'
import kirjat from './tiedot/kirjat.json'

import kirjat_Halssila from './tiedot/kirjat_Halssila.json'
import kirjat_Jyväskylä_yhteiskokoelma from './tiedot/kirjat_Jyväskylä_yhteiskokoelma.json'
import kirjat_Jyväskylä_pääkirjasto from './tiedot/kirjat_Jyväskylän_pääkirjasto.json'
import kirjat_Keljonkangas from './tiedot/kirjat_Keljonkangas.json'
import kirjat_Keltinmäki from './tiedot/kirjat_Keltinmäki.json'
import kirjat_Kuokkala from './tiedot/kirjat_Kuokkala.json'
import kirjat_Palokka from './tiedot/kirjat_Palokka.json'
import kirjat_Säynätsalo from './tiedot/kirjat_Säynätsalo.json'
import kirjat_Vaajakoski from './tiedot/kirjat_Vaajakoski.json'

import kannetvapaana from './tiedot/kannetvapaana.json'
import kannetlainassa from './tiedot/kannetlainassa.json'
import TaulukkoKomponentti from './komponentit/TaulukkoKomponentti'
import TaulukkoKuvaKomponentti from './komponentit/TaulukkoKuvaKomponentti'
import TaulukkoKuvaHarmaannettuKomponentti from './komponentit/TaulukkoKuvaHarmaannettuKomponentti'
import ViimeksiPaivitettyKomponentti from './komponentit/ViimeksipaivitettyKomponentti'



import Alert from 'react-bootstrap/Alert';

const App = () => {
    return (

    <p>
        <span align="center">
            <br />
            <h1>Libit!</h1>
            <div>    
                <ViimeksiPaivitettyKomponentti data={viimeksipaivitetty} />
            </div> 
            <br />                           
        </span>
        <br />
        <div align="center">
        <Alert variant="light">
            <Alert.Heading> Libit lyhyesti </Alert.Heading>
            <p>
                Sivulla on suosituimpien kohteiden saatavuus yhdellä sivulla.  Päivitetään tietoja omalla ajallani. 
            </p><p>Libits sopii sinulle jos menet kirjatoon lähinnä katsomaan onko kirjastossa sillä hetkellä vapaana mukavia elokuvia. Toivon että tämä tuo lukuiloa lapsille ja nuorille.
            </p>
        </Alert>
        </div>
        <br />        
            
        <span >
            <TaulukkoKomponentti data={kirjat_Vaajakoski} />
        </span>    
        <span >
            <TaulukkoKomponentti data={kirjat_Halssila} />
        </span>
        <span >
            <TaulukkoKomponentti data={kirjat_Jyväskylä_pääkirjasto} />
        </span>
        <span >
            <TaulukkoKomponentti data={kirjat_Jyväskylä_yhteiskokoelma} />
        </span>        
        <span >
            <TaulukkoKomponentti data={kirjat_Keljonkangas} />
        </span>
        <span >
            <TaulukkoKomponentti data={kirjat_Keltinmäki} />
        </span>
        <span >
            <TaulukkoKomponentti data={kirjat_Kuokkala} />
        </span>
        <span >
            <TaulukkoKomponentti data={kirjat_Palokka} />
        </span>
        <span >
            <TaulukkoKomponentti data={kirjat_Säynätsalo} />
        </span>
    
        {/*
        <div>
            <TaulukkoKuvaKomponentti data={kannetvapaana} />
        </div>
        <div>
            <TaulukkoKuvaHarmaannettuKomponentti data={kannetlainassa} />
        </div>   
        */}

    </p>
    
    );
  };
  export default App;