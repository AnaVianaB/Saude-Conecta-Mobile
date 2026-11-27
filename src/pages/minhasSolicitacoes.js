
import React from 'react';

import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

import {
  ClipboardList,
  CalendarDays,
  MapPin,
  Clock,
  ArrowLeft,
} from 'lucide-react-native';

import { useSolicitacoes } from '../componentes/SolicitacoesContext';
import styles from '../styles/minhasSolicitacoes';

export default function MinhasSolicitacoes({ navigation }) {
  const { solicitacoes } = useSolicitacoes();

  return (
    <View style={styles.container}>

      <View style={styles.cabecalho}>

        <TouchableOpacity
          style={styles.botaoVoltar}
          onPress={() => navigation.goBack()}
        >
          <ArrowLeft size={23} color="#FFFFFF" />
        </TouchableOpacity>

        <Text style={styles.titulo}>
          Minhas solicitações
        </Text>

        <Text style={styles.subtitulo}>
          Acompanhe seus pedidos de atendimento.
        </Text>

      </View>

      <ScrollView
        contentContainerStyle={styles.conteudo}
        showsVerticalScrollIndicator={false}
      >

        {solicitacoes.length === 0 ? (

          <View style={styles.vazio}>

            <ClipboardList size={55} color="#2878C8" />

            <Text style={styles.tituloVazio}>
              Nenhuma solicitação ainda
            </Text>

            <Text style={styles.textoVazio}>
              Quando você solicitar um atendimento, ele aparecerá aqui.
            </Text>

            <TouchableOpacity
              style={styles.botaoSolicitar}
              onPress={() => navigation.navigate('Solicitacoes')}
            >
              <Text style={styles.textoBotao}>
                Solicitar atendimento
              </Text>
            </TouchableOpacity>

          </View>

        ) : (

          <>

            <Text style={styles.quantidade}>
              {solicitacoes.length} solicitação(ões) registrada(s)
            </Text>

            {solicitacoes.map((item) => (

              <View
                key={item.id}
                style={styles.card}
              >

                <View style={styles.linhaTitulo}>

                  <Text style={styles.especialidade}>
                    {item.especialidade}
                  </Text>

                  <View style={styles.status}>
                    <Clock size={14} color="#B7791F" />

                    <Text style={styles.textoStatus}>
                      {item.status}
                    </Text>
                  </View>

                </View>

                <View style={styles.separador} />

                <View style={styles.informacao}>
                  <MapPin size={19} color="#2878C8" />

                  <Text style={styles.textoInformacao}>
                    {item.unidade}
                  </Text>
                </View>

                <View style={styles.informacao}>
                  <CalendarDays size={19} color="#2878C8" />

                  <Text style={styles.textoInformacao}>
                    Solicitado em {item.data}
                  </Text>
                </View>

              </View>

            ))}

          </>

        )}

      </ScrollView>

    </View>
  );
}
