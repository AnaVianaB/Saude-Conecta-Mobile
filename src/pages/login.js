
import React, { useState } from 'react';

import {
  View,
  Image,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';

import {
  HeartPulse,
  Eye,
  EyeOff,
} from 'lucide-react-native';

import styles from '../styles/login';

export default function Login({ navigation }) {

  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);

  function entrar() {
    if (!email || !senha) {
      Alert.alert(
        'Atenção',
        'Preencha o e-mail e a senha.'
      );
      return;
    }

    navigation.replace('Home');
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >

      <ScrollView
        contentContainerStyle={styles.conteudo}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >

        {/* LOGO */}

        <View style={styles.logoContainer}>

          <View style={styles.logo}>
            <Image source={require('../../assets/logo-app.png')} style={styles.logoImagem} resizeMode="contain" accessibilityLabel="Logo Saúde Conecta" />
          </View>

          <Text style={styles.nomeApp}>
            Saúde Conecta
          </Text>

          <Text style={styles.slogan}>
            Sua saúde mais próxima de você.
          </Text>

        </View>

        {/* FORMULÁRIO */}

        <View style={styles.formulario}>

          <Text style={styles.titulo}>
            Bem-vindo!
          </Text>

          <Text style={styles.subtitulo}>
            Entre com seus dados para continuar.
          </Text>

          {/* EMAIL */}

          <View style={styles.campoContainer}>

            <Text style={styles.label}>
              E-mail
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Digite seu e-mail"
              placeholderTextColor="#94A3B8"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />

          </View>

          {/* SENHA */}

          <View style={styles.campoContainer}>

            <Text style={styles.label}>
              Senha
            </Text>

            <View style={styles.senhaContainer}>

              <TextInput
                style={styles.inputSenha}
                placeholder="Digite sua senha"
                placeholderTextColor="#94A3B8"
                value={senha}
                onChangeText={setSenha}
                secureTextEntry={!mostrarSenha}
              />

              <TouchableOpacity
                style={styles.botaoOlho}
                onPress={() => setMostrarSenha(!mostrarSenha)}
              >
                {mostrarSenha ? (
                  <EyeOff size={21} color="#64748B" />
                ) : (
                  <Eye size={21} color="#64748B" />
                )}
              </TouchableOpacity>

            </View>

          </View>

          {/* ESQUECI A SENHA */}

          <TouchableOpacity style={styles.esqueciSenha}>
            <Text style={styles.textoEsqueci}>
              Esqueci minha senha
            </Text>
          </TouchableOpacity>

          {/* BOTÃO ENTRAR */}

          <TouchableOpacity
            style={styles.botaoEntrar}
            onPress={entrar}
          >
            <Text style={styles.textoBotao}>
              Entrar
            </Text>
          </TouchableOpacity>

          {/* CADASTRO */}

          <View style={styles.cadastroContainer}>

            <Text style={styles.textoCadastro}>
              Ainda não possui uma conta?
            </Text>

            <TouchableOpacity
              onPress={() => navigation.navigate('Cadastro')}
            >
              <Text style={styles.linkCadastro}>
                Cadastre-se
              </Text>
            </TouchableOpacity>

          </View>

        </View>

        <Text style={styles.rodape}>
          Saúde Conecta © 2026
        </Text>

      </ScrollView>

    </KeyboardAvoidingView>
  );
}
