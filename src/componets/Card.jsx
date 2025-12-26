function Card (props) {
    return(
        <>
        <div className="card" style={{backgroundColor: props.bgcor, color: props.cor}}>
           <img src={props.icone} alt="Ícone" className="card-icon"/>
            <h1>{props.titulo}</h1>
            <span>{props.descricao}</span>
            </div>
       </>
    );
}
export default Card;