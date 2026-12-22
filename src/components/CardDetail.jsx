import { Link } from "react-router-dom"



export default function CardDetail({ game }) {
    

    return(
        <section className="detail text-colour">
            <h4 className=" fw-bold text-colour py-3">{game.name}</h4>
            <img 
                src={`http://127.0.0.1:8000/storage/${game.cover}`} 
                alt="Game Cover" 
                className="img-fluid mb-2"
                
            /> 
            <div className="d-flex justify-content-center align-items-center mb-3">
                <h5 className="fw-bold text-colour me-2">
                    Rating:
                </h5>
                <h7>{game.rating}/5</h7>
            </div>
            
            
            
            <div className="d-flex flex-wrap gap-1 mb-2 justify-content-center">
                {game.consoles.map((platform) => (
                    <span 
                        key={platform.id} 
                        className="badge rounded-pill border small text-colour"
                        style={{backgroundColor: platform.color, color: '#fff'}}
                    >
                        {platform.name}
                    </span>
                ))}
            </div>
            <h5 className="text-colour fw-bold">Descrizione:</h5>
            <div className="container text-center mb-3">
                {game.description}
            </div>

            <div className="text-center">
                {game.is_recomended ? (
                    <span className="badge bg-success mb-2 text-colour">Raccomandato</span>
                ) : (
                    <span className="badge not-recommended mb-2 text-colour">Non è Raccomandato</span>
                )}
            </div>
            <div><a href="/"  role="button" className="btn text-colour back-btn my-4">Indietro</a></div>
        </section>
    )
}



