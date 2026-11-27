
import React from 'react';

import {
  View,
  Image,
  Text,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';

import {
  MapPin,
  CalendarDays,
  Hospital,
  MessageCircle,
  Settings,
  ClipboardList,
  HeartPulse,
  Pill,
} from 'lucide-react-native';

import styles from '../styles/home';

export default function Home({ navigation }) {

  return (
    <View style={styles.container}>

      <StatusBar
        backgroundColor="#2878C8"
        barStyle="light-content"
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
      >

        {/* CABEÇALHO */}

        <View style={styles.cabecalho}>

          <View>
            <Text style={styles.saudacao}>
              Olá, seja bem-vindo!
            </Text>

            <Text style={styles.nomeApp}>
              Nome do usuario
            </Text>
          </View>

          <TouchableOpacity
            style={styles.botaoConfig}
            onPress={() => navigation.navigate('Configuracoes')}
          >
            <Settings size={24} color="#FFFFFF" />
          </TouchableOpacity>

        </View>

        {/* LOCALIZAÇÃO */}

        <View style={styles.localizacao}>

          <MapPin size={20} color="#2878C8" />

          <View>
            <Text style={styles.textoLocalizacao}>
              Sua localização
            </Text>

            <Text style={styles.textoRegiao}>
              Consulte unidades próximas
            </Text>
          </View>

        </View>

        {/* DESTAQUE */}

        <View style={styles.destaque}>

          <View style={styles.iconeDestaque}>
            <Image source={require('../../assets/logo-app.png')} style={styles.logoDestaque} resizeMode="contain" accessibilityLabel="Logo Saúde Conecta" />
          </View>

          <Text style={styles.tituloDestaque}>
            Cuide da sua saúde!
          </Text>

          <Text style={styles.descricaoDestaque}>
            Encontre unidades de saúde e solicite atendimento
            de maneira simples e prática.
          </Text>

          <TouchableOpacity
            style={styles.botaoDestaque}
            onPress={() => navigation.navigate('Solicitacoes')}
          >
            <Text style={styles.textoBotaoDestaque}>
              Solicitar atendimento
            </Text>
          </TouchableOpacity>

        </View>

        {/* SERVIÇOS */}

        <View style={styles.secao}>

          <Text style={styles.tituloSecao}>
            Serviços disponíveis
          </Text>

          <View style={styles.grade}>

            <TouchableOpacity
              style={styles.cartao}
              onPress={() => navigation.navigate('Hospitais')}
            >
              <Hospital size={30} color="#2878C8" />

              <Text style={styles.tituloCartao}>
                Hospitais e UBS
              </Text>

              <Text style={styles.descricaoCartao}>
                Encontre unidades próximas
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.cartao}
              onPress={() => navigation.navigate('Solicitacoes')}
            >
              <CalendarDays size={30} color="#2878C8" />

              <Text style={styles.tituloCartao}>
                Atendimento
              </Text>

              <Text style={styles.descricaoCartao}>
                Solicite um atendimento
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.cartao}
              onPress={() => navigation.navigate('MinhasSolicitacoes')}
            >
              <ClipboardList size={30} color="#2878C8" />

              <Text style={styles.tituloCartao}>
                Minhas solicitações
              </Text>

              <Text style={styles.descricaoCartao}>
                Acompanhe seus pedidos
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.cartao}
              onPress={() => navigation.navigate('Chatbot')}
            >
              <MessageCircle size={30} color="#2878C8" />

              <Text style={styles.tituloCartao}>
                Assistente virtual
              </Text>

              <Text style={styles.descricaoCartao}>
                Tire suas dúvidas
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.cartao}
              onPress={() => navigation.navigate('Medicamentos')}
            >
              <Pill size={30} color="#2878C8" />

              <Text style={styles.tituloCartao}>
                Medicamentos
              </Text>

              <Text style={styles.descricaoCartao}>
                Consulte a disponibilidade nas unidades
              </Text>
            </TouchableOpacity>

          </View>

        </View>

      </ScrollView>

      {/* MENU INFERIOR */}

      <View style={styles.menuInferior}>

        <TouchableOpacity style={styles.itemMenu}>
          <HeartPulse size={23} color="#2878C8" />
          <Text style={styles.menuAtivo}>Início</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.itemMenu}
          onPress={() => navigation.navigate('Hospitais')}
        >
          <Hospital size={23} color="#64748B" />
          <Text style={styles.textoMenu}>Hospitais</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.itemMenu}
          onPress={() => navigation.navigate('Solicitacoes')}
        >
          <ClipboardList size={23} color="#64748B" />
          <Text style={styles.textoMenu}>Solicitações</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.itemMenu}
          onPress={() => navigation.navigate('Configuracoes')}
        >
          <Settings size={23} color="#64748B" />
          <Text style={styles.textoMenu}>Perfil</Text>
        </TouchableOpacity>

      </View>

    </View>
  );
}
