import { View, Text, TouchableOpacity, TextInput } from "react-native";
import { globalStyles } from "../../styles/globalStyles";
import { useState, useEffect } from "react";
import { login, loginGoogle } from "@/services/auth";
import { useRouter } from "expo-router";
import * as WebBrowser from "expo-web-browser";
import * as Google from "expo-auth-session/providers/google";

WebBrowser.maybeCompleteAuthSession();

const LoginApp = () => {
  const router = useRouter();

  const goRegisterApp = () => {
    router.push("/RegisterApp/RegisterApp");
  };

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState();

  const loging = async () => {
    const resultado = await login(email, password);

    setErrorMessage(resultado);

    if (resultado === true) {
      router.push("/");
      setErrorMessage("");
    } else {
      console.log(`Hay un error de registro: ${errorMessage}`);
    }
  };

  const [googleError, setGoogleError] = useState("");
  const [googleLoading, setGoogleLoading] = useState(false);

  const [request, response, promptAlert] = Google.useAuthRequest({
    androidClientId: process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID,
    iosClientId: process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID,
    webClientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID,
  });

  useEffect(() => {
    if (!response) return;

    if (response.type === "success") {
      const idToken =
        response.params?.id_token || response.authentication?.idToken;

      if (!idToken) {
        setGoogleError(
          "No se pudo obtener el token de Google. Inténtalo de nuevo.",
        );
        setGoogleLoading(false);
        return;
      }

      (async () => {
        const resultado = await loginGoogle(idToken);

        if (resultado?.ok) {
          setGoogleError("");
          router.replace("/");
        } else {
          setGoogleError(
            resultado?.error || "No se pudo iniciar sesión con Google.",
          );
        }

        setGoogleLoading(false);
      })();
    } else if (response.type === "error") {
      console.error("Error de Google Auth:", response.error);
      setGoogleError(
        "No se pudo conectar con Google. Revisa tu conexión e inténtalo de nuevo.",
      );
      setGoogleLoading(false);
    } else if (response.type === "cancel" || response.type === "dismiss") {
      setGoogleLoading(false);
    } else {
      setGoogleLoading(false);
    }
  }, [response]);

  async function handleGoogleLogin() {
    if (googleLoading) return;

    setGoogleError("");

    if (!request) {
      setGoogleError(
        "El servicio de Google aún está cargando. Inténtalo de nuevo en un momento.",
      );
      return;
    }

    setGoogleLoading(true);

    try {
      await promptAlert();
    } catch (error) {
      console.error("Error al abrir Google Auth:", error);
      setGoogleError(
        "No se pudo abrir la ventana de inicio de sesión de Google. Inténtalo de nuevo.",
      );
      setGoogleLoading(false);
    }
  }

  return (
    <>
      <View style={globalStyles.containerCenter}>
        <Text style={globalStyles.textpH1}>Iniciar sesion</Text>
        <TextInput
          placeholder="Email"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />
        <TextInput
          placeholder="Contraseña"
          secureTextEntry={true}
          autoCapitalize="none"
          value={password}
          onChangeText={setPassword}
        />
        <TouchableOpacity style={globalStyles.buttonYes} onPress={loging}>
          <Text style={globalStyles.buttonText}>Entrar</Text>
        </TouchableOpacity>
        {errorMessage !== true ? <Text>{errorMessage}</Text> : null}
        <TouchableOpacity
          style={globalStyles.buttonYes}
          onPress={goRegisterApp}
        >
          <Text style={globalStyles.buttonText}>Registrarse</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={globalStyles.buttonYes}
          onPress={handleGoogleLogin}
          disabled={googleLoading}
        >
          <Text style={globalStyles.buttonText}>
            {googleLoading ? "Conectando..." : "Entrar con Google"}
          </Text>
        </TouchableOpacity>
        {googleError ? (
          <Text style={{ color: "#F28B82", marginTop: 10, textAlign: "center" }}>
            {googleError}
          </Text>
        ) : null}
      </View>
    </>
  );
};

export default LoginApp;
