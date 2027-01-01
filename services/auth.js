/*
getAuth — ya lo tienes
GoogleAuthProvider — para el botón de Google
signInWithEmailAndPassword — para el correo y contraseña
signInWithPopup — para el botón de Google, no recomendable ya que es una aplicacion movil
onAuthStateChanged — te avisa cada vez que cambia el usuario
*/
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithCredential,
  GoogleAuthProvider
} from "firebase/auth";
import { auth } from "./firebase.js";
// import { idToken } from "../Login/LoginApp.js";

export async function registrar(email, password) {
  try {
    const credencial = await createUserWithEmailAndPassword(
      auth,
      email,
      password,
    );
    console.log("Usuario creado:", credencial.user.uid);

    return true;
  } catch (error) {
    if (error instanceof Error) {
      const errorRegister = JSON.stringify(error.message);
      console.error("Error:", errorRegister);
      return errorRegister;
    }
  }
}

export async function login(email, password) {
  try {
    const loginUser = await signInWithEmailAndPassword(auth, email, password);
    console.log("Usuario logeado:", loginUser.user.uid);

    return true;
  } catch (error) {
    let errorMessage;
    // Intenta obtener el mensaje de error de forma segura
    if (error && typeof error === "object" && "message" in error) {
      errorMessage = error.message;
    } else if (typeof error === "string") {
      // Por si el error ya es una cadena
      errorMessage = error;
    } else {
      // Fallback: si es un error desconocido, lo convertimos a string
      errorMessage = String(error);
    }

    console.error("Error:", errorMessage);
    return errorMessage;
  }
}

function getGoogleAuthErrorMessage(error) {
  const code = error?.code;

  switch (code) {
    case "auth/network-request-failed":
      return "No se pudo conectar con Google. Revisa tu conexión a internet e inténtalo de nuevo.";
    case "auth/account-exists-with-different-credential":
      return "Ya existe una cuenta con este correo usando otro método de inicio de sesión.";
    case "auth/operation-not-allowed":
      return "El inicio de sesión con Google no está habilitado en el proyecto.";
    case "auth/popup-closed-by-user":
    case "auth/cancelled-popup-request":
      return "Se canceló el inicio de sesión con Google.";
    case "auth/invalid-credential":
    case "auth/invalid-id-token":
    case "auth/internal-error":
    case "auth/invalid-argument":
      return "No se pudo validar la sesión de Google. Inténtalo de nuevo.";
    default:
      return "No se pudo iniciar sesión con Google. Inténtalo de nuevo.";
  }
}

export async function loginGoogle(idToken) {
  if (!idToken) {
    console.error("loginGoogle: no se recibió idToken");
    return {
      ok: false,
      error: "No se pudo obtener la credencial de Google. Inténtalo de nuevo.",
    };
  }

  try {
    const credential = GoogleAuthProvider.credential(idToken);
    const logGoogle = await signInWithCredential(auth, credential);
    const usuario = logGoogle.user;

    console.log(
      "Usuario de Google autenticado:",
      usuario.uid,
      usuario.displayName,
      usuario.email,
    );

    return { ok: true, user: usuario };
  } catch (error) {
    console.error(
      "Error al iniciar sesión con Google:",
      error?.code,
      error?.message,
    );
    return { ok: false, error: getGoogleAuthErrorMessage(error) };
  }
}
