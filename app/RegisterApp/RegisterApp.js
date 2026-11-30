import { View, Text, TouchableOpacity, TextInput } from "react-native";
import { globalStyles } from "../../styles/globalStyles";

const RegisterApp = () => {

  return (
    <>
        <View style={globalStyles.containerCenter}>
        <Text style={globalStyles.textpH1}>Registrate aquí</Text>
        <TextInput
          placeholder="Email"
          autoCapitalize="none"
        />
        <TextInput
          placeholder="Contraseña"
          secureTextEntry={true}
          autoCapitalize="none"
        />
        <TextInput
          placeholder="Confirmar contraseña"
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
          <Text style={globalStyles.buttonText}>Registrate con Google</Text>
        </TouchableOpacity>
        </View>
    </>
  );
};

export default RegisterApp;
