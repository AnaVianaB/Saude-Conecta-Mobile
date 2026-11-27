
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F2F7FD',
  },

  cabecalho: {
    backgroundColor: '#2878C8',
    paddingHorizontal: 22,
    paddingTop: 45,
    paddingBottom: 30,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    alignItems: 'center',
  },

  botaoVoltar: {
    alignSelf: 'flex-start',
    marginBottom: 18,
    padding: 5,
  },

  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
  },

  subtitulo: {
    fontSize: 14,
    color: '#DCEBFA',
    textAlign: 'center',
    marginTop: 7,
  },

  conteudo: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 45,
  },

  quantidade: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '600',
    marginBottom: 16,
    marginLeft: 3,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 19,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E4EDF8',
    elevation: 3,
    shadowColor: '#2878C8',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.08,
    shadowRadius: 7,
  },

  linhaTitulo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },

  especialidade: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#263B53',
    flex: 1,
    marginRight: 8,
  },

  status: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF3D6',
    paddingVertical: 7,
    paddingHorizontal: 10,
    borderRadius: 20,
  },

  textoStatus: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#B7791F',
    marginLeft: 5,
  },

  separador: {
    height: 1,
    backgroundColor: '#EDF2F7',
    marginBottom: 16,
  },

  informacao: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 13,
  },

  textoInformacao: {
    fontSize: 14,
    color: '#64748B',
    marginLeft: 12,
    flex: 1,
  },

  vazio: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 30,
    alignItems: 'center',
    marginTop: 25,
    borderWidth: 1,
    borderColor: '#E4EDF8',
    elevation: 3,
    shadowColor: '#2878C8',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.07,
    shadowRadius: 8,
  },

  tituloVazio: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#263B53',
    marginTop: 18,
    marginBottom: 9,
    textAlign: 'center',
  },

  textoVazio: {
    fontSize: 14,
    color: '#8190A3',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 24,
  },

  botaoSolicitar: {
    backgroundColor: '#2878C8',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
  },

  textoBotao: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },

});

export default styles;
