import { useEffect, useState } from "react";

function Formulario() {
  //estado
  //set é uma função aonde podemos modificar utilizando o ()
  const [desabilitado, setDesabilitado] = useState(false);
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");


  // useEffect(()=>{
  //   console.log("componente")
  //   adicionarUsuario()
  // },[nome])
  
  const [usuario, setUsuario] = useState([
    {
      nome: "matheus",
      email: "matheuslima@gmail.com",
    },
    {
      nome: "marina",
      email: "marina@gmail.com",
    },
  ]);
  
  // useEffect(() => {
  //   console.log("Lista de usuários atualizada:", usuario);
  // }, [usuario]);
  

  // const [formData, setFormData] = useState({
  //     nome: "",
  //     email: "",
  // });
  const acionar = () => {
    setDesabilitado(!desabilitado);
  };

  // const handleChange = (event) => {

  //     const { name, value } = event.target;
  //     setFormData((prevData) => ({
  //         ...prevData,
  //         [name]: value,
  //     }));
  // }

  const adicionarUsuario = () =>{
 
    if(usuario.find((usuario) => usuario.nome == nome || usuario.email == email)){
        alert("ja existe")
        return;
    }
    setUsuario([{
        nome: nome,
        email: email
    },...usuario])

  }

  const removerUsuario = () =>{
    const usuarioRemovido = usuario.filter(usuario => usuario.email != email)
    setUsuario(usuarioRemovido)

  }


  return (
    <>
      <div>
        {usuario.map((usuario, index) => (

            <div key={index}>
             <div>{usuario.nome}</div>
            <div >{usuario.email}</div>
            </div>
          
        ))}
      </div>

      <label>
        Nome
        <input
          onChange={(e) => setNome(e.target.value)}
          disabled={desabilitado}
          type="text"
        />
      </label>
      <br />
      <label>
        Email
        <input
          onChange={(e) => setEmail(e.target.value)}
          disabled={desabilitado}
          type="text"
        />
      </label>
      <br />
      <button onClick={removerUsuario}> remover usuario</button>
        <button onClick={adicionarUsuario}>adicionar usuario</button><br></br>
      <button onClick={acionar}>
        
        {desabilitado ? "desabilitado" : "habilitar"}{" "}
      </button>

      <p>nome:{nome}</p>
      <p>email:{email}</p>
      {/* {<p>Nome: {formData.nome}</p>
        <p>Email: {formData.email}</p>} */}

        
    </>

    // )
  );
}
export default Formulario;

// {/* <input onChange={handleChange} disabled={desabilitado} type="text"/> */}
