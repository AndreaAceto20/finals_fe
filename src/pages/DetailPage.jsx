import Card from "../components/Card";
import { useEffect, useState} from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import CardDetail from "../components/CardDetail";



export default function DetailPage(){
    const [game, setGame] = useState([])
    const [loading, setLoading] = useState(true)
    const {id} = useParams()
    console.log(id)

    function fetchGame(){
        axios.get(`http://127.0.0.1:8000/api/games/${id}`)
            .then(res=>{
                setGame(res.data.data)
                setLoading(false)
            })
            .catch(error => {
                console.error('Errore nel caricamento:', error)
                setLoading(false)
            })
    }

    useEffect(fetchGame, [])

    if (loading) {
        return <div className="text-center mt-5 text-colour">Caricamento giochi...</div>
    }

    return (
        <>
        <section className="container d-flex justify-content-center">
        <CardDetail game={game}> </CardDetail>
        </section>
        
        
        </>
    )
        
    

}