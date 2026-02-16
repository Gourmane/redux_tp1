import { Link } from "react-router-dom"
import { useState } from "react"
import { useSelector , useDispatch } from "react-redux"
import { addUserAction } from "../config/actionCreatore"
import { useNavigate } from "react-router-dom"

export default function UserForm(){

    const usersN = useSelector(data => data.user.length)
    const dispatch = useDispatch()

    const navigate = useNavigate()


    const [user,setUser] = useState({nom:"",email:""})
   
    function handlChange(e){
        setUser({...user , [e.target.name] : e.target.value})
    }

    function handlAjoute(){
        dispatch(addUserAction({
            id:usersN+1,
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
          <button onClick={handlAjoute}> User List</button>
        

        </form>
        </>
    )
}