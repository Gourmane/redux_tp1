import {Link} from 'react-router-dom'
import {useDispatch, useSelector} from 'react-redux'
import { deleteUserAction } from '../config/actionCreatore'

export default function UserList(){

    const userList = useSelector(data => data.user)
    const dispatch = useDispatch()

    function handlDelete(id){
        dispatch(deleteUserAction(id))
    }
    return(
        <>
         
         <Link to='/add'>
          <button> + ADD</button>
         </Link>
         
          <table border='1'>

            <thead>
                <tr>
                    <th>id</th><th>nom</th><th>email</th>
                </tr>
            </thead>
            <tbody>
                {userList.map(u=>(
                    <tr key={u.id}>
                        <td>{u.id} </td>
                        <td>{u.nom} </td>
                        <td>{u.email} </td>
                        <td>
                           <Link to={`/updateUser/${u.id}`}>
                            <button>update</button>
                           </Link>
                            <button onClick={ ()=> handlDelete(u.id)}>supprimer</button>
                            </td>
                    </tr>
                ))}
            </tbody>

          </table>
        </>
    )
}