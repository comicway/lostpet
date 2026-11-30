/*
getAuth — ya lo tienes
GoogleAuthProvider — para el botón de Google
signInWithEmailAndPassword — para el correo y contraseña
signInWithPopup — para el botón de Google
onAuthStateChanged — te avisa cada vez que cambia el usuario
*/
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "./firebase.js";

export async function registrar(email, password) {
  try {
    const credencial = await createUserWithEmailAndPassword(auth, email, password);
    console.log("Usuario creado:", credencial.user.uid);
  } catch (error) {
    if (error instanceof Error) {
      console.error("Error:", error.message);
    }
  }
}
