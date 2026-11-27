
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F5F8FC',
  },

  conteudo: {
    padding: 22,
    paddingBottom: 40,
  },

  cabecalho: {
    marginBottom: 22,
  },

  titulo: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#263238',
  },

  subtitulo: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 8,
    lineHeight: 21,
  },

  aviso: {
    backgroundColor: '#DCEBFA',
    borderRadius: 13,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 25,
  },

  textoAviso: {
    flex: 1,
    color: '#35434D',
    fontSize: 13,
    lineHeight: 19,
  },

  tituloSecao: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#263238',
    marginBottom: 14,
    marginTop: 8,
  },

  listaEspecialidades: {
    gap: 10,
    marginBottom: 25,
  },

  cardEspecialidade: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DCEBFA',
    borderRadius: 12,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  selecionado: {
    backgroundColor: '#2878C8',
    borderColor: '#2878C8',
  },

  textoEspecialidade: {
    flex: 1,
    fontSize: 14,
    color: '#35434D',
    fontWeight: '600',
  },

  textoSelecionado: {
    color: '#FFFFFF',
  },

  cardUnidade: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E1EAF2',
    borderRadius: 13,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 12,
  },

  unidadeSelecionada: {
    borderColor: '#2878C8',
    borderWidth: 2,
  },

  iconeUnidade: {
    width: 43,
    height: 43,
    backgroundColor: '#DCEBFA',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  infoUnidade: {
    flex: 1,
  },

  nomeUnidade: {
    fontSize: 13,
    color: '#263238',
    fontWeight: 'bold',
  },

  endereco: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 5,
  },

  tipoUnidade: {
    fontSize: 11,
    color: '#2878C8',
    fontWeight: 'bold',
    marginTop: 5,
  },

  botaoEnviar: {
    backgroundColor: '#2878C8',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 10,
    marginTop: 22,
  },

  textoBotao: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },

  botaoMinhas: {
    padding: 16,
    alignItems: 'center',
  },

  textoMinhas: {
    color: '#2878C8',
    fontSize: 14,
    fontWeight: 'bold',
  },

});

export default styles;
