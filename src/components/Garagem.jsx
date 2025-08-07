import Carros from './Carros'
import Imagens from './Imagens'


function Garagem (){
    const carros = ['Fusca', 'Brasilia', 'Delrey', 'Belina', 'Rural'];

    return(
        <div>
            <h1>Os carros que estão na Garagem</h1>
            <ul>
                {carros.map((carro) => (<Carros nome={carro} />))}
                
            </ul>

            <Imagens/>
        </div>
    );
}
export default Garagem;

