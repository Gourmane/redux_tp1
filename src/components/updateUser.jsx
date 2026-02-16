import { Link, useParams } from "react-router-dom"
import { useState } from "react"
import { useSelector , useDispatch } from "react-redux"
import { updateUserAction } from "../config/actionCreatore"
import { useNavigate } from "react-router-dom"

export default function UserUpdate(){

    const {id} = useParams()

    const usersD = useSelector(data => data.user.find(u=>u.id == id))
    const dispatch = useDispatch()

    const navigate = useNavigate()


    const [user,setUser] = useState({nom:usersD.nom,email:usersD.email})
   
    function handlChange(e){
        setUser({...user , [e.target.name] : e.target.value})
    }

    function handlUpdate(){
        dispatch(updateUserAction({
             id:usersD.id,
            nom:user.nom,
            email:user.email
        }))
        navigate('/')
    }


    return(
        <>
        <h1>form</h1>

        <form onSubmit={(e)=>e.preventDefault()}>
          <input name='nom' value={user.nom} onChange={handlChange} placeholder="nom"/>
          <input name='email' value={user.email} onChange={handlChange} placeholder="nom"/>
          <button onClick={handlUpdate}> modifier</button>
        

        </form>
        </>
    )
}