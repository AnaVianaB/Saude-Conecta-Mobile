
import React, { useState } from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Switch,
  Alert,
} from 'react-native';

import {
  ArrowLeft,
  User,
  Palette,
  Bell,
  ShieldCheck,
  Info,
  LogOut,
  Check,
} from 'lucide-react-native';

import styles from '../styles/config';

export default function Configuracoes({ navigation }) {

  const [notificacoes, setNotificacoes] = useState(true);
  const [corSelecionada, setCorSelecionada] = useState('#2878C8');

  const cores = [
    '#2878C8',
    '#16A085',
    '#7952B3',
    '#E67E22',
    '#34495E',
  ];

  function sair() {
    Alert.alert(
      'Sair da conta',
      'Tem certeza de que deseja sair do aplicativo?',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Sair',
          style: 'destructive',
          onPress: () => navigation.replace('Login'),
        },
      ]
    );
  }

  function editarPerfil() {
    Alert.alert(
      'Meu perfil',
      'A edição dos dados do perfil será implementada posteriormente.'
    );
  }

  return (
    <View style={styles.container}>

      {/* CABEÇALHO */}

      <View
        style={[
          styles.cabecalho,
          { backgroundColor: corSelecionada },
        ]}
      >
        <TouchableOpacity
          style={styles.botaoVoltar}
          onPress={() => navigation.goBack()}
        >
          <ArrowLeft size={24} color="#FFFFFF" />
        </TouchableOpacity>

        <Text style={styles.tituloCabecalho}>
          Configurações
        </Text>

        <Text style={styles.subtituloCabecalho}>
          Personalize sua experiência
        </Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.conteudo}
      >

        {/* MINHA CONTA */}

        <Text style={styles.tituloSecao}>
          Minha conta
        </Text>

        <TouchableOpacity
          style={styles.opcao}
          onPress={editarPerfil}
        >
          <View style={styles.icone}>
            <User size={23} color={corSelecionada} />
          </View>

          <View style={styles.infoOpcao}>
            <Text style={styles.nomeOpcao}>
              Meu perfil
            </Text>

            <Text style={styles.descricaoOpcao}>
              Visualizar e editar meus dados
            </Text>
          </View>

          <ArrowLeft
            size={20}
            color="#94A3B8"
            style={{ transform: [{ rotate: '180deg' }] }}
          />
        </TouchableOpacity>

        {/* APARÊNCIA */}

        <Text style={styles.tituloSecao}>
          Aparência
        </Text>

        <View style={styles.cartao}>
          <View style={styles.linhaTitulo}>
            <Palette size={23} color={corSelecionada} />

            <View style={styles.infoOpcao}>
              <Text style={styles.nomeOpcao}>
                Cor do aplicativo
              </Text>

              <Text style={styles.descricaoOpcao}>
                Escolha sua cor preferida
              </Text>
            </View>
          </View>

          <View style={styles.listaCores}>
            {cores.map((cor) => (
              <TouchableOpacity
                key={cor}
                style={[
                  styles.cor,
                  { backgroundColor: cor },
                  corSelecionada === cor && styles.corSelecionada,
                ]}
                onPress={() => setCorSelecionada(cor)}
              >
                {corSelecionada === cor && (
                  <Check size={20} color="#FFFFFF" />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* NOTIFICAÇÕES */}

        <Text style={styles.tituloSecao}>
          Preferências
        </Text>

        <View style={styles.opcao}>
          <View style={styles.icone}>
            <Bell size={23} color={corSelecionada} />
          </View>

          <View style={styles.infoOpcao}>
            <Text style={styles.nomeOpcao}>
              Notificações
            </Text>

            <Text style={styles.descricaoOpcao}>
              Receber avisos do aplicativo
            </Text>
          </View>

          <Switch
            value={notificacoes}
            onValueChange={setNotificacoes}
            trackColor={{
              false: '#CBD5E1',
              true: corSelecionada,
            }}
            thumbColor="#FFFFFF"
          />
        </View>

        {/* SEGURANÇA */}

        <Text style={styles.tituloSecao}>
          Sobre o aplicativo
        </Text>

        <View style={styles.opcao}>
          <View style={styles.icone}>
            <ShieldCheck size={23} color={corSelecionada} />
          </View>

          <View style={styles.infoOpcao}>
            <Text style={styles.nomeOpcao}>
              Privacidade e segurança
            </Text>

            <Text style={styles.descricaoOpcao}>
              Informações sobre seus dados
            </Text>
          </View>
        </View>

        <View style={styles.opcao}>
          <View style={styles.icone}>
            <Info size={23} color={corSelecionada} />
          </View>

          <View style={styles.infoOpcao}>
            <Text style={styles.nomeOpcao}>
              Sobre o Nome do App
            </Text>

            <Text style={styles.descricaoOpcao}>
              Versão 1.0.0
            </Text>
          </View>
        </View>

        {/* SAIR */}

        <TouchableOpacity
          style={styles.botaoSair}
          onPress={sair}
        >
          <LogOut size={21} color="#DC4545" />

          <Text style={styles.textoSair}>
            Sair da conta
          </Text>
        </TouchableOpacity>

        <Text style={styles.rodape}>
          Nome do App © 2026
        </Text>

      </ScrollView>
    </View>
  );
}
