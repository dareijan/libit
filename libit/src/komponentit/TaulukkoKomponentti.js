import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import "bootstrap-icons/font/bootstrap-icons.css";
import InformaatioIkoni from "./InformaatioIkoni";


const TaulukkoKomponentti = ({ data }) => {
    const rows = data.map(item => Object.values(item));
    
    return (
      <Container>
          {rows.map((row, index1) => (
            <Row className="py-3" key={index1}>
                {row.map((cell, index) => 
               
                  <Col className='kirjatspan-col' key={index} xs={(index === 0 || index === 2 ) ? 4 : 2}>             

                    {/*{index===0  ? cleanText(cell) : ""} pisteitä sisältävät*/}

                    {index===0 || index===2 ? cell : ""}  {/* perusrivi */}

                    {cell.length === 3 ? cell : ""}  {/* kirjastoluokan sisältävät*/}
                    
                    {cell.substring(0,3)==='htt' ? <a href={cell} alt='Linkki' target='_blank' rel='noopener noreferrer'>Linkki </a> : ""}
                    {index===1  && (cell.substring(0,4)==='Vara' || cell.substring(0,4)==='Kulj') ? <i class="bi bi-clock-fill"></i> : ""}
                    {index===1  && (cell.substring(0,4)!=='Vara' && cell.substring(0,4)!=='Kulj') ? cell : ""}

                    {index===1  && cell.length===0 ? <i class="bi bi-arrow-return-left"></i> : ""}

                    {index === 3 && (cell.substring(0,6)==='Aikuis') ? <InformaatioIkoni text={cell} id={`${index1}-${index}`} label={`Aikuistenosasto`} />  : ""}
                    {index === 3 && (cell.substring(0,6)==='Lasten') ? <InformaatioIkoni text={cell} id={`${index1}-${index}`} label={`Lastenosasto`} />  : ""}
                    {index === 3 && (cell.substring(0,6)==='Nuorte') ? <InformaatioIkoni text={cell} id={`${index1}-${index}`} label={`Nuortennosasto`} />  : ""}

                  </Col>
              )}
          </Row>
          
          ))}
      </Container>
    );
  };
  


/* function cleanText(str) {
  let result = String(str ?? '');

  // If the string ends with "...", remove the dots and the (partial) word before them
  if (result.endsWith('...')) {
    result = result.slice(0, -3);           // remove the three dots
    result = result.replace(/\S+$/, '');    // remove the last word
  }

  // Remove ":" and "=" characters
  result = result.replace(/[:=]/g, '');

  // Collapse leftover double spaces and trim
  return result.replace(/\s{2,}/g, ' ').trim();
}*/
  export default TaulukkoKomponentti;