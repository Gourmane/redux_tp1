export function addUserAction(user){
    return {type:'addUser' , payload:user}
}

export function updateUserAction(id){
    return {type:'updateUser' , payload:id}
}

export function deleteUserAction(id){
    return {type:'deleteUser' , payload:id}
}