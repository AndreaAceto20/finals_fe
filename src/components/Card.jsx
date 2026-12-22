import { Link } from "react-router-dom"



export default function Card({ games }) {
    // Se games non esiste o è vuoto, non renderizzare nulla
    if (!games || games.length === 0) {
        return <div>Caricamento giochi...</div>
    }

    return(
        <section className="d-flex flex-wrap justify-content-center text-center">
            {
                games.map((game) => (
                                        <Link to={`/${game.id}`} key={game.id} className="text-decoration-none">
                        <div className="mx-2 px-3 py-3 my-2 card border-info-subtle d-flex flex-column justify-content-between" style={{width: '250px', height: '400px'}}>
                            <div>
                                <img 
                                    src={`http://127.0.0.1:8000/storage/${game.cover}`} 
                                    alt="Game Cover" 
                                    className="img-fluid mb-2"
                                    style={{width: '100%', height: '200px', objectFit: 'cover'}}
                                /> 
                                <h6 className=" fw-bold text-colour">{game.name}</h6>
                                <p className="small text-colour">
                                    Rating: {game.rating}/5
                                </p>
                                
                                {game.is_recomended ? (
                                    <span className="badge bg-success mb-2 text-colour">Raccomandato</span>
                                ) : <span className="badge not-recommended mb-2 text-colour">Non è Raccomandato</span>}
                                
                                <div className="d-flex flex-wrap gap-1 mb-2">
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
                            </div>
                            
                            <div className="mt-auto">
                                <button className="btn btn-outline-primary btn-sm w-100 text-colour">
                                    Vedi dettagli
                                </button>
                            </div>
                        </div>
                    </Link>
                ))
            }
        </section>
    )
}



