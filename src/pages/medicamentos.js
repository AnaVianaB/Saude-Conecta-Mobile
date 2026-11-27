import React, { useMemo, useState } from 'react';

import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';

import { ArrowLeft, Search, Pill, MapPin, RefreshCw } from 'lucide-react-native';
import styles from '../styles/medicamentos';

const MEDICAMENTOS_DEMONSTRACAO = [
  {
    id: 1,
    nome: 'Dipirona 500 mg',
    unidade: 'UBS Centro',
    municipio: 'Município de exemplo',
    status: 'Disponível',
    atualizado: 'Dado demonstrativo',
  },
  {
    id: 2,
    nome: 'Paracetamol 500 mg',
    unidade: 'UBS Centro',
    municipio: 'Município de exemplo',
    status: 'Consultar unidade',
    atualizado: 'Dado demonstrativo',
  },
  {
    id: 3,
    nome: 'Amoxicilina 500 mg',
    unidade: 'Hospital Municipal',
    municipio: 'Município de exemplo',
    status: 'Indisponível',
    atualizado: 'Dado demonstrativo',
  },
  {
    id: 4,
    nome: 'Losartana 50 mg',
    unidade: 'UBS Bairro',
    municipio: 'Município de exemplo',
    status: 'Disponível',
    atualizado: 'Dado demonstrativo',
  },
];

const FILTROS = ['Todos', 'Disponível', 'Indisponível', 'Consultar unidade'];

export default function MedicamentosScreen({ navigation }) {
  const [busca, setBusca] = useState('');
  const [municipio, setMunicipio] = useState('');
  const [filtro, setFiltro] = useState('Todos');

  const lista = useMemo(() => {
    const termoBusca = busca.trim().toLocaleLowerCase('pt-BR');
    const termoMunicipio = municipio.trim().toLocaleLowerCase('pt-BR');

    return MEDICAMENTOS_DEMONSTRACAO.filter((medicamento) => {
      const correspondeBusca =
        medicamento.nome.toLocaleLowerCase('pt-BR').includes(termoBusca) ||
        medicamento.unidade.toLocaleLowerCase('pt-BR').includes(termoBusca);

      const correspondeMunicipio = medicamento.municipio
        .toLocaleLowerCase('pt-BR')
        .includes(termoMunicipio);

      const correspondeStatus =
        filtro === 'Todos' || medicamento.status === filtro;

      return correspondeBusca && correspondeMunicipio && correspondeStatus;
    });
  }, [busca, municipio, filtro]);

  const limparFiltros = () => {
    setBusca('');
    setMunicipio('');
    setFiltro('Todos');
  };

  const renderStatus = (status) => {
    let statusStyle = styles.consultar;
    let textoStyle = styles.textoConsultar;

    if (status === 'Disponível') {
      statusStyle = styles.disponivel;
      textoStyle = styles.textoDisponivel;
    } else if (status === 'Indisponível') {
      statusStyle = styles.indisponivel;
      textoStyle = styles.textoIndisponivel;
    }

    return (
      <View style={[styles.status, statusStyle]}>
        <Text style={[styles.statusTexto, textoStyle]}>{status}</Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#2878C8" barStyle="light-content" />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.conteudo}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.topo}>
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel="Voltar para a página inicial"
            style={styles.botaoVoltar}
            onPress={() => navigation.goBack()}
          >
            <ArrowLeft size={21} color="#2878C8" />
          </TouchableOpacity>

          <View style={styles.header}>
            <View style={styles.tagContainer}>
              <Pill size={14} color="#2878C8" />
              <Text style={styles.tag}>REDE DE SAÚDE</Text>
            </View>

            <Text style={styles.titulo}>Consulta de medicamentos</Text>

            <Text style={styles.subtitulo}>
              Pesquise medicamentos e consulte a disponibilidade informada
              pelas unidades de saúde.
            </Text>
          </View>
        </View>

        <View style={styles.pesquisa}>
          <View style={styles.campoPesquisa}>
            <Search size={18} color="#94A3B8" />
            <TextInput
              style={styles.inputPesquisa}
              placeholder="Medicamento ou unidade"
              placeholderTextColor="#94A3B8"
              value={busca}
              onChangeText={setBusca}
              returnKeyType="search"
              accessibilityLabel="Pesquisar medicamento ou unidade"
            />
          </View>

          <View style={styles.campoPesquisa}>
            <MapPin size={18} color="#94A3B8" />
            <TextInput
              style={styles.inputPesquisa}
              placeholder="Pesquisar município"
              placeholderTextColor="#94A3B8"
              value={municipio}
              onChangeText={setMunicipio}
              returnKeyType="search"
              accessibilityLabel="Pesquisar município"
            />
          </View>
        </View>

        <Text style={styles.filtroTitulo}>Disponibilidade</Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filtros}
          contentContainerStyle={styles.filtrosConteudo}
        >
          {FILTROS.map((item) => (
            <TouchableOpacity
              key={item}
              accessibilityRole="button"
              accessibilityState={{ selected: filtro === item }}
              style={[
                styles.botaoFiltro,
                filtro === item && styles.filtroAtivo,
              ]}
              onPress={() => setFiltro(item)}
            >
              <Text
                style={[
                  styles.textoFiltro,
                  filtro === item && styles.textoFiltroAtivo,
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.aviso}>
          <Text style={styles.avisoTexto}>
            Dados fictícios para demonstração. Confirme a disponibilidade
            diretamente com a unidade de saúde antes de se deslocar.
          </Text>
        </View>

        <View style={styles.resultadosLinha}>
          <Text style={styles.resultados}>
            Medicamentos encontrados: {lista.length}
          </Text>

          {(busca || municipio || filtro !== 'Todos') && (
            <TouchableOpacity
              style={styles.limpar}
              onPress={limparFiltros}
            >
              <RefreshCw size={13} color="#2878C8" />
              <Text style={styles.limparTexto}>Limpar</Text>
            </TouchableOpacity>
          )}
        </View>

        {lista.map((medicamento) => (
          <View key={medicamento.id} style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={styles.iconeMedicamento}>
                <Pill size={20} color="#2878C8" />
              </View>
              <Text style={styles.nome}>{medicamento.nome}</Text>
            </View>

            <Text style={styles.unidade}>
              Unidade: {medicamento.unidade}
            </Text>

            <Text style={styles.municipio}>
              Município: {medicamento.municipio}
            </Text>

            {renderStatus(medicamento.status)}

            <Text style={styles.atualizacao}>
              Atualização: {medicamento.atualizado}
            </Text>
          </View>
        ))}

        {lista.length === 0 && (
          <View style={styles.vazioContainer}>
            <Search size={30} color="#94A3B8" />
            <Text style={styles.vazio}>Nenhum medicamento encontrado.</Text>
            <Text style={styles.vazioAjuda}>
              Tente alterar o nome, município ou filtro de disponibilidade.
            </Text>
            <TouchableOpacity style={styles.botaoLimpar} onPress={limparFiltros}>
              <Text style={styles.botaoLimparTexto}>Limpar pesquisa</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </View>
  );
}
