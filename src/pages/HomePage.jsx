import { useEffect, useState } from "react";
import axios from "axios";
import Card from "../components/Card";

export default function HomePage(){
    const [games, setGames] = useState([])
    const [loading, setLoading] = useState(true)

    function fetchGames(){
        axios.get('http://127.0.0.1:8000/api/games')
            .then(res=>{
                setGames(res.data.data)
                setLoading(false)
            })
            .catch(error => {
                console.error('Errore nel caricamento:', error)
                setLoading(false)
            })
    }

    useEffect(fetchGames, [])

    if (loading) {
        return <div className="text-center mt-5 text-colour">Caricamento giochi...</div>
    }

    return(
        <>
            
            <h1 className="mb-4 text-colour">I nostri giochi</h1>
            <Card games={games} />
        
        </>
    )
}