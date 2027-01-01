import { View, Text, TouchableOpacity, TextInput } from "react-native";
import { useState } from "react";
import { globalStyles } from "../../styles/globalStyles";
import { registrar } from "@/services/auth";
import { useRouter } from "expo-router";

const RegisterApp = () => {

  const router = useRouter();

  const goLoginApp = () => {
    router.push('/Login/LoginApp')
  };

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState();

  const register = async () => {
    if (password !== confirmPassword) {

      setErrorMessage("Las contraseñas deben coincidir")

      return errorMessage


    } else {

      const resultado = await registrar(email, password);

      setErrorMessage(resultado);

      if (resultado === true) {
        router.push("/");
        setErrorMessage("");
      } else {
        console.log(`Hay un error de registro: ${errorMessage}`);
      }
    }
  };

  return (
    <>
      <View style={globalStyles.containerCenter}>
        <Text style={globalStyles.textpH1}>Registrate aquí</Text>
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

        <TextInput
          placeholder="Confirmar contraseña"
          secureTextEntry={true}
          autoCapitalize="none"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
        />
        <TouchableOpacity style={globalStyles.buttonYes} onPress={register}>
          <Text style={globalStyles.buttonText}>Registrarse</Text>
        </TouchableOpacity>
        {password !== confirmPassword ? (
          <Text>{errorMessage}</Text>
        ) : null}
        <TouchableOpacity style={globalStyles.buttonYes} onPress={goLoginApp}>
          <Text style={globalStyles.buttonText}>Tengo cuenta</Text>
        </TouchableOpacity>
        <TouchableOpacity style={globalStyles.buttonYes}>
          <Text style={globalStyles.buttonText}>Registrate con Google</Text>
        </TouchableOpacity>
      </View>
    </>
  );
};

export default RegisterApp;
