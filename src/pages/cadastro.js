
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';

import { ArrowLeft, User, Mail, Lock, Eye, EyeOff } from 'lucide-react-native';

import styles from '../styles/cadastro';

export default function Cadastro({ navigation }) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [mostrarConfirmacao, setMostrarConfirmacao] = useState(false);

  
function cadastrar() {
  if (!nome || !email || !senha || !confirmarSenha) {
    Alert.alert('Atenção', 'Preencha todos os campos.');
    return;
  }

  if (!email.includes('@') || !email.includes('.')) {
    Alert.alert('E-mail inválido', 'Digite um endereço de e-mail válido.');
    return;
  }

  if (senha.length < 6) {
    Alert.alert('Senha inválida', 'A senha deve ter pelo menos 6 caracteres.');
    return;
  }

  if (senha !== confirmarSenha) {
    Alert.alert('Senhas diferentes', 'As senhas digitadas não são iguais.');
    return;
  }

  Alert.alert(
    'Cadastro realizado!',
    'Agora você pode acessar sua conta.',
    [
      {
        text: 'Ir para o Login',
        onPress: () => navigation.navigate('Login'),
      },
    ]
  );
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
        <TouchableOpacity
          style={styles.voltar}
          onPress={() => navigation.goBack()}
        >
          <ArrowLeft size={23} color="#2878C8" />
          <Text style={styles.textoVoltar}>Voltar</Text>
        </TouchableOpacity>

        <View style={styles.cabecalho}>
          <View style={styles.logo}>
            <User size={35} color="#FFFFFF" />
          </View>

          <Text style={styles.nomeApp}>Saúde Conecta</Text>
          <Text style={styles.slogan}>
            Sua saúde mais próxima de você.
          </Text>
        </View>

        <View style={styles.formulario}>
          <Text style={styles.titulo}>Criar conta</Text>

          <Text style={styles.subtitulo}>
            Preencha seus dados para começar.
          </Text>

          <View style={styles.campoContainer}>
            <Text style={styles.label}>Nome completo</Text>

            <TextInput
              style={styles.input}
              placeholder="Digite seu nome completo"
              placeholderTextColor="#94A3B8"
              value={nome}
              onChangeText={setNome}
              autoCapitalize="words"
            />
          </View>

          <View style={styles.campoContainer}>
            <Text style={styles.label}>E-mail</Text>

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

          <View style={styles.campoContainer}>
            <Text style={styles.label}>Senha</Text>

            <View style={styles.senhaContainer}>
              <TextInput
                style={styles.inputSenha}
                placeholder="Crie uma senha"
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

          <View style={styles.campoContainer}>
            <Text style={styles.label}>Confirmar senha</Text>

            <View style={styles.senhaContainer}>
              <TextInput
                style={styles.inputSenha}
                placeholder="Digite a senha novamente"
                placeholderTextColor="#94A3B8"
                value={confirmarSenha}
                onChangeText={setConfirmarSenha}
                secureTextEntry={!mostrarConfirmacao}
              />

              <TouchableOpacity
                style={styles.botaoOlho}
                onPress={() => setMostrarConfirmacao(!mostrarConfirmacao)}
              >
                {mostrarConfirmacao ? (
                  <EyeOff size={21} color="#64748B" />
                ) : (
                  <Eye size={21} color="#64748B" />
                )}
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity
            style={styles.botaoCadastrar}
            onPress={cadastrar}
          >
            <Text style={styles.textoBotao}>Criar minha conta</Text>
          </TouchableOpacity>

          <View style={styles.loginContainer}>
            <Text style={styles.textoLogin}>
              Já possui uma conta?
            </Text>

            <TouchableOpacity
              onPress={() => navigation.navigate('Login')}
            >
              <Text style={styles.linkLogin}>Entrar</Text>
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
