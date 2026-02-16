# Pourquoi update ne marche pas

## Le problème

**Dans `src/config/reducer.jsx:15`:**
```javascript
case'updateUser':
   return {...state, user : state.user.map(u=>u.id == action.payload ? action.payload : u )}
```

## Explication

**Le dispatch envoie un objet complet :**
```javascript
// updateUser.jsx:24-28
dispatch(updateUserAction({
    id:usersD.id,
    nom:user.nom,
    email:user.email
}))
```

**Mais la comparaison compare ID avec l'objet entier :**
```javascript
u.id == action.payload
// 1 == {id:1, nom:"...", email:"..."}  → false
```

**Résultat :**
- La condition `u.id == action.payload` est toujours `false`
- Le map retourne toujours l'utilisateur original `u`
- L'utilisateur n'est jamais remplacé par les nouvelles données

## La solution

Corriger la comparaison pour comparer les IDs :
```javascript
case'updateUser':
   return {...state, user : state.user.map(u=>u.id == action.payload.id ? action.payload : u )}
//                                                          ↑↑↑
//                                               Compare l'ID, pas l'objet entier
```

## Résumé du bug

| Ce que tu compares | Résultat | Problème |
|-------------------|----------|----------|
| `1 == {id:1,...}` | `false`  | Objet vs nombre |
| `1 == 1`          | `true`   | Nombre vs nombre ✓ |
