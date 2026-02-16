// reducer.js
const initialState = 
  { user :[
    {id:1,nom:'mostafa' , email:'h@gmail.com'}
  ] }


export default function reducer( state = initialState , action){

  switch(action.type){
    case'addUser':
       return {...state, user : [...state.user , action.payload]}

    case'updateUser':
       return {...state, user : state.user.map(u=>u.id == action.payload.id ? action.payload : u )}   

    case'deleteUser':
       return {...state, user : state.user.filter(u=>u.id!==action.payload) }

    default:
     return state
  }

}

