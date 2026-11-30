import { View, Text, TouchableOpacity, TextInput } from "react-native";
import { globalStyles } from "../../styles/globalStyles";

const Login = () => {

  return (
    <>
        <View style={globalStyles.containerCenter}>
        <Text style={globalStyles.textpH1}>Iniciar sesion</Text>
        <TextInput
          placeholder="Email"
          autoCapitalize="none"
        />
        <TextInput
          placeholder="Contraseña"
          secureTextEntry={true}
          autoCapitalize="none"
        />
        <TouchableOpacity style={globalStyles.buttonYes}>
          <Text style={globalStyles.buttonText}>Entrar</Text>
        </TouchableOpacity>
        <TouchableOpacity style={globalStyles.buttonYes}>
          <Text style={globalStyles.buttonText}>Registrarse</Text>
        </TouchableOpacity>
        <TouchableOpacity style={globalStyles.buttonYes}>
          <Text style={globalStyles.buttonText}>Entrar con Google</Text>
        </TouchableOpacity>
        </View>
    </>
  );
};

export default Login;
