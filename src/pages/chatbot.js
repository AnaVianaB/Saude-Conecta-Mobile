
import React, { useState, useRef, useEffect } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

import { Send, Bot, UserRound } from 'lucide-react-native';

import styles from '../styles/chatbot';

const perguntas = [
  'Como encontro hospitais?',
  'Como faço uma solicitação?',
  'Quais especialidades existem?',
  'Como acompanho minhas solicitações?',
];

const respostas = [
  {
    palavras: ['hospital', 'hospitais', 'unidade', 'ubs', 'localizar'],
    resposta:
      'Para encontrar unidades de saúde, acesse a opção "Hospitais" no menu principal. Lá você poderá consultar as unidades disponíveis no aplicativo.',
  },
  {
    palavras: ['solicitação', 'solicitacao', 'consulta', 'agendar', 'marcar'],
    resposta:
      'Para fazer uma solicitação, entre na opção "Solicitações", escolha a especialidade desejada e preencha as informações solicitadas. Depois, você poderá acompanhar o andamento.',
  },
  {
    palavras: ['especialidade', 'especialidades', 'médico', 'medico', 'atendimento'],
    resposta:
      'O Saúde Conecta permite consultar as especialidades disponíveis no aplicativo. Acesse a área de solicitações para visualizar as opções cadastradas.',
  },
  {
    palavras: ['acompanhar', 'minhas solicitações', 'minhas solicitacoes', 'status', 'andamento'],
    resposta:
      'Você pode acompanhar suas solicitações acessando "Minhas Solicitações". Nessa tela, será possível visualizar o status de cada pedido.',
  },
  {
    palavras: ['cadastro', 'conta', 'registrar'],
    resposta:
      'Para criar uma conta, acesse a opção "Cadastrar" na tela inicial e preencha os dados solicitados.',
  },
  {
    palavras: ['senha', 'esqueci'],
    resposta:
      'Se você estiver com dificuldades para acessar sua conta, verifique se digitou corretamente seu e-mail e sua senha. Esta versão demonstrativa ainda não possui recuperação automática de senha.',
  },
  {
    palavras: ['saúde conecta', 'aplicativo', 'app', 'objetivo', 'funciona'],
    resposta:
      'O Saúde Conecta é um projeto que busca facilitar o acesso às informações sobre unidades de saúde e tornar o acompanhamento de solicitações mais simples.',
  },
  {
    palavras: ['obrigado', 'obrigada', 'valeu'],
    resposta:
      'Por nada! Estou aqui para ajudar. Se tiver outra dúvida sobre o Saúde Conecta, pode perguntar!',
  },
  {
    palavras: ['oi', 'olá', 'ola', 'bom dia', 'boa tarde', 'boa noite'],
    resposta:
      'Olá! Que bom ter você por aqui. Como posso ajudar com o Saúde Conecta?',
  },
];

export default function Chatbot() {
  const [mensagem, setMensagem] = useState('');

  const [conversa, setConversa] = useState([
    {
      id: '1',
      texto:
        'Olá! Eu sou o assistente virtual do Saúde Conecta.\n\nPosso ajudar você a entender como utilizar o aplicativo. O que gostaria de saber?',
      tipo: 'bot',
    },
  ]);

  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollToEnd({ animated: true });
  }, [conversa]);

  function gerarResposta(texto) {
    const textoNormalizado = texto
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');

    const resultado = respostas.find((item) =>
      item.palavras.some((palavra) => {
        const palavraNormalizada = palavra
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '');

        return textoNormalizado.includes(palavraNormalizada);
      })
    );

    if (resultado) {
      return resultado.resposta;
    }

    return 'Ainda não consegui entender sua dúvida. Você pode perguntar sobre hospitais, especialidades, solicitações ou funcionamento do Saúde Conecta.';
  }

  function enviarMensagem(texto = mensagem) {
    const textoEnviado = texto.trim();

    if (!textoEnviado) return;

    const mensagemUsuario = {
      id: Date.now().toString(),
      texto: textoEnviado,
      tipo: 'usuario',
    };

    const mensagemBot = {
      id: (Date.now() + 1).toString(),
      texto: gerarResposta(textoEnviado),
      tipo: 'bot',
    };

    setConversa((anterior) => [
      ...anterior,
      mensagemUsuario,
      mensagemBot,
    ]);

    setMensagem('');
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
    >
      <View style={styles.header}>
        <View style={styles.headerIcon}>
          <Bot color="#FFFFFF" size={27} />
        </View>

        <View style={styles.headerInfo}>
          <Text style={styles.headerTitle}>Assistente Virtual</Text>
          <Text style={styles.headerSubtitle}>
            Saúde Conecta • Online
          </Text>
        </View>
      </View>

      <ScrollView
        ref={scrollRef}
        style={styles.chat}
        contentContainerStyle={styles.chatContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.dateText}>CONVERSA</Text>

        {conversa.map((item) => (
          <View
            key={item.id}
            style={[
              styles.messageRow,
              item.tipo === 'usuario' && styles.userRow,
            ]}
          >
            {item.tipo === 'bot' && (
              <View style={styles.botAvatar}>
                <Bot color="#2878C8" size={19} />
              </View>
            )}

            <View
              style={[
                styles.messageBubble,
                item.tipo === 'usuario'
                  ? styles.userBubble
                  : styles.botBubble,
              ]}
            >
              <Text
                style={[
                  styles.messageText,
                  item.tipo === 'usuario' && styles.userText,
                ]}
              >
                {item.texto}
              </Text>
            </View>

            {item.tipo === 'usuario' && (
              <View style={styles.userAvatar}>
                <UserRound color="#FFFFFF" size={18} />
              </View>
            )}
          </View>
        ))}

        <View style={styles.quickQuestions}>
          <Text style={styles.quickTitle}>PERGUNTAS FREQUENTES</Text>

          {perguntas.map((pergunta, index) => (
            <TouchableOpacity
              key={index}
              style={styles.questionButton}
              onPress={() => enviarMensagem(pergunta)}
            >
              <Text style={styles.questionText}>{pergunta}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      <View style={styles.inputArea}>
        <TextInput
          style={styles.input}
          placeholder="Digite sua mensagem..."
          placeholderTextColor="#94A3B8"
          value={mensagem}
          onChangeText={setMensagem}
          multiline
        />

        <TouchableOpacity
          style={[
            styles.sendButton,
            !mensagem.trim() && styles.sendButtonDisabled,
          ]}
          onPress={() => enviarMensagem()}
          disabled={!mensagem.trim()}
        >
          <Send color="#FFFFFF" size={21} />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}
