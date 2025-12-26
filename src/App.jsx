import './App.css'
import Card from "./componets/card";
import Contador from "./componets/Contador"
import Gerenciamento from "./componets/Gerenciamento"
import bitcoinIcoin from './assets/bitcoin.svg'
import etherIcoin from './assets/ethereum.svg'
import solanaIcoin from './assets/solana.svg'
import dogeIcoin from './assets/dogecoin.svg'
import Formulario from './componets/Formulario';
function App() {


  return (
    <>
    
      {/* <Contador/> */}
      {/* <Formulario/> */}
      
    {/* <Gerenciamento/> */}
    
    {/* <div className="container"> */}
   
   <div className="container">
   <Card bgcor={'#F7931A'} cor={'white'} icone={bitcoinIcoin} titulo={'Bitcoin'} descricao={'Pioneira, descentralizada, criada em 2009 por Satoshi Nakamoto'} />
   <Card bgcor={'#627EEA'} cor={'white'} icone={etherIcoin} titulo={'ethereum'} descricao={'Blockchain para contratos inteligentes e aplicativos descentralizados.'} />
   <Card bgcor={'#00FFA3'} cor={'white'} icone={solanaIcoin}titulo={'solana'} descricao={'Alta performance, ideal para transações rápidas e escaláveis.'} />
   <Card bgcor={'#C2A633'} cor={'white'} icone={dogeIcoin} titulo={'doge'} descricao={'Inspirada em meme, divertida, apoiada por uma comunidade engajada.'} />
  </div>
    </>
  )
}

export default App
