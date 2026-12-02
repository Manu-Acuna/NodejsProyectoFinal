import {db} from "../config/firebase.js";
import { collection, addDoc, getDocs, query, where} from "firebase/firestore";

const usersCollection = collection(db, "usuarios");

export const buscarPorEmail = async (email) => {
    
    const busquedaEmail = query(usersCollection, where("email", "==", email));
    const querySnapshot = await getDocs(busquedaEmail);

    if (querySnapshot.empty) {
        return null;
    }

    const userDoc = querySnapshot.docs[0];
    return {id: userDoc.id, ...userDoc.data()}

}

export const crear = async ({email, password}) => {

    const userRef = await addDoc(usersCollection, {email, password});

    return {id: userRef.id, email};
};


