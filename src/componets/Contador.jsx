import { useState } from "react"

function Contador(){

    // const exemplo = useState(0)

    // console.log(exemplo)
    //     getter    setter     
    const[contador, setContador] = useState(0)
    let msg = ''
    if(contador >= 30){
    msg = 'passou de 30'
    }
    
    function contar(){
        setContador(contador + 1)
    }

    function decrementar(){
        setContador(contador - 1)
    }

    return(
        <>
            <h1>Contador</h1>
            {/* <button onClick={exemplo}>Contar</button> */}
            <button onClick={contar}>Contar</button>
            <button onClick={decrementar}>Decrementar</button>
            <div>{contador}
            <div>{msg}</div>
            {/* {contador > 30 & "passou de 30"} */}
            </div>
        </>
    )
}
export default Contador
