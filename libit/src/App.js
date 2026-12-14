
import { useState, useEffect } from 'react';

import "./App.css";
import viimeksipaivitetty from './tiedot/viimeksipaivitetty.json'

import TaulukkoKomponentti from './komponentit/TaulukkoKomponentti'
import ViimeksiPaivitettyKomponentti from './komponentit/ViimeksipaivitettyKomponentti'


import Form from 'react-bootstrap/Form';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

const createLoaders = (folder) => ({
/*  J: () => import(`./tiedot/kirjat_P.json`),
  kirjaset: () => import(`./kirjaset/kirjat_P.json`),
  */
  kirjat_Halssila: () => import(`./tiedot/${folder}/kirjat_Halssila.json`),
  kirjat_Jyväskylä_yhteiskokoelma: () => import(`./tiedot/${folder}/kirjat_Jyväskylä_yhteiskokoelma.json`),
  kirjat_Jyväskylä_pääkirjasto: () => import(`./tiedot/${folder}/kirjat_Jyväskylän_pääkirjasto.json`),
  kirjat_Keljonkangas: () => import(`./tiedot/${folder}/kirjat_Keljonkangas.json`),
  kirjat_Keltinmäki: () => import(`./tiedot/${folder}/kirjat_Keltinmäki.json`),
  kirjat_Kuokkala: () => import(`./tiedot/${folder}/kirjat_Kuokkala.json`),
  kirjat_Palokka: () => import(`./tiedot/${folder}/kirjat_Palokka.json`),
  kirjat_Säynätsalo: () => import(`./tiedot/${folder}/kirjat_Säynätsalo.json`),
  
  kirjat_Vaajakoski: () => import(`./tiedot/${folder}/kirjat_Vaajakoski.json`),
})

const FOLDERS = ['video', 'esine', 'lautapeli']

export default function App() {

    const [place, setPlace] = useState(
        () => new URLSearchParams(window.location.search).get('place') || 'l'
    )
    const [data, setData] = useState(null)
    const [error, setError] = useState(null)

    useEffect(() => {
        setError(null)

        const folder = FOLDERS.includes(place) ? place : 'video'

        const entries = Object.entries(createLoaders(folder)).map(
            async ([name, load]) => [name, (await load()).default]
        )

        Promise.all(entries)
            .then((results) => setData(Object.fromEntries(results)))
            .catch((error) => console.error('Loading failed:', error))
        }, [place])

  if (error) return <p>{error} <a href={window.location.pathname}>Back to default</a></p>
  if (!data) return <p>Loading...</p>
  return (
    <p>
        <div align="center">
            <br />
            <h1>Libit!</h1>
            <div>    
                <ViimeksiPaivitettyKomponentti data={viimeksipaivitetty} />
            </div> 
            <br />                           
        <br />

      <Container>
        <Row>
          <Col md="9" class="rivispan-col">
            <br />

            <div align="center">
              <div
                className="mb-3"
                style={{
                  maxWidth: '200px',
                  margin: '0 auto',
                }}
              >
                <Form.Select
                size="sm"
                value={place}
                onChange={(e) => {
                    const selected = e.target.value
                    setPlace(selected)
                    window.history.replaceState(null, '', `?place=${encodeURIComponent(selected)}`)
                }}
                >
                  <option value="video">Video</option>

                  <option value="esine">Esine </option>

                  <option value="lautapeli">Lautapeli</option>

               </Form.Select>
              </div>


            </div>
          </Col>
        </Row>
      </Container>

        </div>
        <br />        
            
        <span >
            <TaulukkoKomponentti data={data.kirjat_Vaajakoski} />
        </span>    
        <span >
            <TaulukkoKomponentti data={data.kirjat_Halssila} />
        </span>
        <span >
            <TaulukkoKomponentti data={data.kirjat_Jyväskylä_pääkirjasto} />
        </span>
        <span >
            <TaulukkoKomponentti data={data.kirjat_Jyväskylä_yhteiskokoelma} />
        </span>        
        <span >
            <TaulukkoKomponentti data={data.kirjat_Keljonkangas} />
        </span>
        <span >
            <TaulukkoKomponentti data={data.kirjat_Keltinmäki} />
        </span>
        <span >
            <TaulukkoKomponentti data={data.kirjat_Kuokkala} />
        </span>
        <span >
            <TaulukkoKomponentti data={data.kirjat_Palokka} />
        </span>
        <span >
            <TaulukkoKomponentti data={data.kirjat_Säynätsalo} />
        </span>

    </p>
    
    );
  };
  