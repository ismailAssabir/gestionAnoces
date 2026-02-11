import {annonces, users} from "./db"
import {createSlice, configureStore} from "@reduxjs/toolkit"
const initialState = {
    authentier: false, 
    currentUser: null ,
    annonces:annonces,
    users: users
}

const annonceSlice = createSlice({
    name: "annonces",
    initialState,
    reducers:{
        inserer: (state, action)=>{
            const monId = Math.max(...state.annonces.map(annonce=>annonce.id)) +1;
            state.annonces.push({id: monId,...action.payload})
        },
        modifier: (state, action)=>{
            return{
                ...state,
                annonces: state.annonces.map(annonce=>{
                    if(annonce.id === action.payload.id){
                        return {...annonce,...action.payload}
                    }
                    return annonce
                })
            }
        },
        supprimerAnnonce: (state, action)=>{
            return {
                ...state,
                annonces: state.annonces.filter(annonce=>annonce.id!== action.payload)
            }
        },
        connecter: (state, action)=>{
            state.currentUser = action.payload
            state.authentier = true;
        },
        deconnecter: state=>{
            state.currentUser= null
            state.authentier = false
        },
        inscrire: (state, action)=>{
            const newId = Math.max(...state.users.map(us=>us.id)) + 1;
            return{
                ...state,
                currentUser: action.payload,
                authentier: true,
                users: [...state.users, {id:newId, ...action.payload}]
            }
        }
    }
})
export const store = configureStore({
    reducer:{
    annonces: annonceSlice.reducer
}})
export const {inserer, modifier, supprimerAnnonce, connecter, deconnecter, inscrire} = annonceSlice.actions
