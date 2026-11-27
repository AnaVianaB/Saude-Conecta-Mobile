
import React, { useState } from 'react';

import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';

import {
  Stethoscope,
  MapPin,
  CheckCircle,
  ClipboardList,
} from 'lucide-react-native';

import { useSolicitacoes } from '../componentes/SolicitacoesContext';
import styles from '../styles/solicitacoes';

const especialidades = [
  'Clínica geral',
  'Pediatria',
  'Cardiologia',
  'Dermatologia',
  'Oftalmologia',
  'Ortopedia',
];

const unidades = [
  {
    id: '1',
    nome: 'UBS - Unidade demonstrativa 01',
    endereco: 'Endereço de exemplo',
    tipo: 'UBS',
  },
  {
    id: '2',
    nome: 'Hospital - Unidade demonstrativa 02',
    endereco: 'Endereço de exemplo',
    tipo: 'Hospital',
  },
  {
    id: '3',
    nome: 'UBS - Unidade demonstrativa 03',
    endereco: 'Endereço de exemplo',
    tipo: 'UBS',
  },
];

export default function Solicitacoes({ navigation }) {
  const [especialidade, setEspecialidade] = useState('');
  const [unidade, setUnidade] = useState(null);

  const { adicionarSolicitacao } = useSolicitacoes();

  function enviarSolicitacao() {
    if (!especialidade) {
      Alert.alert('Atenção', 'Escolha o tipo de consulta.');
      return;
    }

    if (!unidade) {
      Alert.alert('Atenção', 'Escolha uma unidade de saúde.');
      return;
    }

    Alert.alert(
      'Confirmar solicitação',
      `Deseja solicitar ${especialidade} em ${unidade.nome}?`,
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Enviar',
          onPress: () => {
            adicionarSolicitacao(especialidade, unidade.nome);

            Alert.alert(
              'Solicitação enviada!',
              'Seu pedido foi registrado e está aguardando análise.',
              [
                {
                  text: 'Ver minhas solicitações',
                  onPress: () =>
                    navigation.replace('MinhasSolicitacoes'),
                },
              ]
            );
          },
        },
      ]
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.conteudo}
      >
        <View style={styles.cabecalho}>
          <Text style={styles.titulo}>
            Solicitar atendimento
          </Text>

          <Text style={styles.subtitulo}>
            Escolha o atendimento que você precisa e uma unidade de saúde.
          </Text>
        </View>

        <View style={styles.aviso}>
          <Stethoscope size={23} color="#2878C8" />

          <Text style={styles.textoAviso}>
            Sua solicitação será encaminhada para análise da unidade escolhida.
          </Text>
        </View>

        <Text style={styles.tituloSecao}>
          1. Escolha o tipo de consulta
        </Text>

        <View style={styles.listaEspecialidades}>
          {especialidades.map((item) => (
            <TouchableOpacity
              key={item}
              style={[
                styles.cardEspecialidade,
                especialidade === item && styles.selecionado,
              ]}
              onPress={() => setEspecialidade(item)}
            >
              <Stethoscope
                size={21}
                color={
                  especialidade === item ? '#FFFFFF' : '#2878C8'
                }
              />

              <Text
                style={[
                  styles.textoEspecialidade,
                  especialidade === item && styles.textoSelecionado,
                ]}
              >
                {item}
              </Text>

              {especialidade === item && (
                <CheckCircle size={19} color="#FFFFFF" />
              )}
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.tituloSecao}>
          2. Escolha uma unidade
        </Text>

        {unidades.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={[
              styles.cardUnidade,
              unidade?.id === item.id && styles.unidadeSelecionada,
            ]}
            onPress={() => setUnidade(item)}
          >
            <View style={styles.iconeUnidade}>
              <MapPin size={23} color="#2878C8" />
            </View>

            <View style={styles.infoUnidade}>
              <Text style={styles.nomeUnidade}>
                {item.nome}
              </Text>

              <Text style={styles.endereco}>
                {item.endereco}
              </Text>

              <Text style={styles.tipoUnidade}>
                {item.tipo}
              </Text>
            </View>

            {unidade?.id === item.id && (
              <CheckCircle size={21} color="#2878C8" />
            )}
          </TouchableOpacity>
        ))}

        <TouchableOpacity
          style={styles.botaoEnviar}
          onPress={enviarSolicitacao}
        >
          <ClipboardList size={21} color="#FFFFFF" />

          <Text style={styles.textoBotao}>
            Enviar solicitação
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botaoMinhas}
          onPress={() => navigation.navigate('MinhasSolicitacoes')}
        >
          <Text style={styles.textoMinhas}>
            Ver minhas solicitações
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}
