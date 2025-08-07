
import fusca from '../assets/Fusca.avif'
import brasilia from '../assets/Brasilia.webp'
import variant from '../assets/Variant.png'
import belina from '../assets/Belina.webp'
import rural from '../assets/Rural.webp'

function Imagens(){
    return(
        <div>
            <h1>Lista de Imagens</h1><br />
            <img src={fusca} alt="Fusca" width={300} height={300}/>
            <img src={brasilia} alt="Brasilia" width={300} height={300}/>
            <img src={variant} alt="Variant"width={300} height={300}/>
            <img src={belina} alt="Belina" width={300} height={300}/>
            <img src={rural} alt="Rural" width={300} height={300} />
            
            
        </div>
    );
}

export default Imagens;