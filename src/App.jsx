// App.js
import './App.css'
import UserList from './components/userList';
import UserForm from './components/userForm';
import {BrowserRouter , Link , Route , Routes} from 'react-router-dom'
import UserUpdate from './components/updateUser';

function App() {

  return (
    <>

   <BrowserRouter>
     <Routes>
      <Route path='/add' element={<UserForm/>} />
      <Route path='/' element={ <UserList/>}/>
      <Route path='/updateUser/:id' element={ <UserUpdate/>}/>
     </Routes>
   </BrowserRouter>
    </>
  );
}


export default App;