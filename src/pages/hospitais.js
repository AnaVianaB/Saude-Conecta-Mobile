import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import {
  ArrowLeft,
  Search,
  Hospital,
  MapPin,
  Clock3,
  Phone,
  ChevronDown,
  ChevronUp,
  Stethoscope,
  RefreshCw,
} from 'lucide-react-native';
import styles from '../styles/hospitais';

// Dados de demonstração. Substitua por dados oficiais quando houver integração com uma API/banco.
const UNIDADES_DEMONSTRACAO = [
  {
    id: 'ubs-centro',
    nome: 'UBS Centro',
    tipo: 'UBS',
    municipio: 'Município de exemplo',
    endereco: 'Rua das Flores, 100 - Centro',
    telefone: '(11) 0000-0001',
    horario: 'Segunda a sexta, das 7h às 17h',
    servicos: ['Clínica geral', 'Vacinação', 'Enfermagem', 'Acompanhamento preventivo'],
  },
  {
    id: 'hospital-municipal',
    nome: 'Hospital Municipal',
    tipo: 'Hospital',
    municipio: 'Município de exemplo',
    endereco: 'Avenida da Saúde, 500 - Centro',
    telefone: '(11) 0000-0002',
    horario: 'Atendimento hospitalar 24 horas',
    servicos: ['Pronto atendimento', 'Exames', 'Internação', 'Especialidades médicas'],
  },
  {
    id: 'ubs-bairro',
    nome: 'UBS Bairro',
    tipo: 'UBS',
    municipio: 'Município de exemplo',
    endereco: 'Rua do Bem-Estar, 45 - Bairro',
    telefone: '(11) 0000-0003',
    horario: 'Segunda a sexta, das 8h às 17h',
    servicos: ['Clínica geral', 'Pré-natal', 'Vacinação', 'Curativos'],
  },
];

const FILTROS = ['Todas', 'UBS', 'Hospital'];

export default function Hospitais({ navigation }) {
  const [busca, setBusca] = useState('');
  const [municipio, setMunicipio] = useState('');
  const [filtro, setFiltro] = useState('Todas');
  const [unidadeAberta, setUnidadeAberta] = useState(null);

  const unidadesFiltradas = useMemo(() => {
    const termo = busca.trim().toLocaleLowerCase('pt-BR');
    const cidade = municipio.trim().toLocaleLowerCase('pt-BR');

    return UNIDADES_DEMONSTRACAO.filter((unidade) => {
      const textoUnidade = `${unidade.nome} ${unidade.endereco} ${unidade.tipo}`.toLocaleLowerCase('pt-BR');
      const correspondeBusca = textoUnidade.includes(termo);
      const correspondeMunicipio = unidade.municipio.toLocaleLowerCase('pt-BR').includes(cidade);
      const correspondeTipo = filtro === 'Todas' || unidade.tipo === filtro;
      return correspondeBusca && correspondeMunicipio && correspondeTipo;
    });
  }, [busca, municipio, filtro]);

  const limparFiltros = () => {
    setBusca('');
    setMunicipio('');
    setFiltro('Todas');
    setUnidadeAberta(null);
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#2878C8" barStyle="light-content" />
      <View style={styles.cabecalho}>
        <TouchableOpacity
          style={styles.botaoVoltar}
          onPress={() => navigation.goBack()}
          accessibilityRole="button"
          accessibilityLabel="Voltar"
        >
          <ArrowLeft size={23} color="#FFFFFF" />
        </TouchableOpacity>
        <View style={styles.cabecalhoTexto}>
          <Text style={styles.tituloCabecalho}>Hospitais e UBS</Text>
          <Text style={styles.subtituloCabecalho}>Encontre unidades de saúde</Text>
        </View>
        <Hospital size={28} color="#FFFFFF" />
      </View>

      <ScrollView contentContainerStyle={styles.conteudo} showsVerticalScrollIndicator={false}>
        <View style={styles.introducao}>
          <Text style={styles.tituloSecao}>Rede de atendimento</Text>
          <Text style={styles.descricao}>
            Pesquise por nome, endereço ou município e filtre por tipo de unidade.
          </Text>
        </View>

        <View style={styles.campoBusca}>
          <Search size={20} color="#64748B" />
          <TextInput
            style={styles.inputBusca}
            placeholder="Buscar hospital, UBS ou endereço"
            placeholderTextColor="#94A3B8"
            value={busca}
            onChangeText={setBusca}
            returnKeyType="search"
          />
        </View>

        <View style={styles.campoBusca}>
          <MapPin size={20} color="#64748B" />
          <TextInput
            style={styles.inputBusca}
            placeholder="Filtrar por município"
            placeholderTextColor="#94A3B8"
            value={municipio}
            onChangeText={setMunicipio}
          />
        </View>

        <Text style={styles.rotuloFiltro}>Tipo de unidade</Text>
        <View style={styles.linhaFiltros}>
          {FILTROS.map((opcao) => {
            const selecionado = filtro === opcao;
            return (
              <TouchableOpacity
                key={opcao}
                style={[styles.filtro, selecionado && styles.filtroSelecionado]}
                onPress={() => setFiltro(opcao)}
              >
                <Text style={[styles.textoFiltro, selecionado && styles.textoFiltroSelecionado]}>
                  {opcao}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.linhaResultado}>
          <Text style={styles.contagem}>{unidadesFiltradas.length} unidade(s) encontrada(s)</Text>
          <TouchableOpacity style={styles.botaoLimpar} onPress={limparFiltros}>
            <RefreshCw size={15} color="#2878C8" />
            <Text style={styles.textoLimpar}>Limpar</Text>
          </TouchableOpacity>
        </View>

        {unidadesFiltradas.length > 0 ? (
          unidadesFiltradas.map((unidade) => {
            const expandida = unidadeAberta === unidade.id;
            return (
              <View key={unidade.id} style={styles.cartaoUnidade}>
                <View style={styles.topoCartao}>
                  <View style={styles.iconeUnidade}>
                    <Hospital size={25} color="#2878C8" />
                  </View>
                  <View style={styles.dadosUnidade}>
                    <Text style={styles.nomeUnidade}>{unidade.nome}</Text>
                    <View style={styles.etiquetaTipo}>
                      <Text style={styles.textoEtiqueta}>{unidade.tipo}</Text>
                    </View>
                  </View>
                </View>

                <View style={styles.informacaoLinha}>
                  <MapPin size={17} color="#64748B" />
                  <Text style={styles.textoInformacao}>{unidade.endereco}</Text>
                </View>
                <View style={styles.informacaoLinha}>
                  <MapPin size={17} color="#64748B" />
                  <Text style={styles.textoInformacao}>{unidade.municipio}</Text>
                </View>

                <TouchableOpacity
                  style={styles.botaoDetalhes}
                  onPress={() => setUnidadeAberta(expandida ? null : unidade.id)}
                  accessibilityRole="button"
                  accessibilityLabel={`${expandida ? 'Ocultar' : 'Ver'} detalhes de ${unidade.nome}`}
                >
                  <Text style={styles.textoBotaoDetalhes}>
                    {expandida ? 'Ocultar detalhes' : 'Ver detalhes'}
                  </Text>
                  {expandida ? <ChevronUp size={19} color="#2878C8" /> : <ChevronDown size={19} color="#2878C8" />}
                </TouchableOpacity>

                {expandida && (
                  <View style={styles.detalhes}>
                    <View style={styles.informacaoLinha}>
                      <Clock3 size={17} color="#64748B" />
                      <Text style={styles.textoInformacao}>{unidade.horario}</Text>
                    </View>
                    <View style={styles.informacaoLinha}>
                      <Phone size={17} color="#64748B" />
                      <Text style={styles.textoInformacao}>{unidade.telefone}</Text>
                    </View>
                    <View style={styles.informacaoLinhaServicos}>
                      <Stethoscope size={17} color="#64748B" />
                      <Text style={styles.subtituloServicos}>Serviços oferecidos</Text>
                    </View>
                    {unidade.servicos.map((servico) => (
                      <Text key={servico} style={styles.itemServico}>• {servico}</Text>
                    ))}
                  </View>
                )}
              </View>
            );
          })
        ) : (
          <View style={styles.semResultados}>
            <Hospital size={35} color="#94A3B8" />
            <Text style={styles.tituloSemResultados}>Nenhuma unidade encontrada</Text>
            <Text style={styles.textoSemResultados}>Tente mudar a busca ou limpar os filtros.</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}
