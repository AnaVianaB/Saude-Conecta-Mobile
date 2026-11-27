
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F5F8FC',
  },

  conteudo: {
    flexGrow: 1,
    paddingHorizontal: 28,
    paddingVertical: 25,
  },

  voltar: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginBottom: 20,
    gap: 7,
  },

  textoVoltar: {
    color: '#2878C8',
    fontSize: 15,
    fontWeight: '600',
  },

  cabecalho: {
    alignItems: 'center',
    marginBottom: 30,
  },

  logo: {
    width: 65,
    height: 65,
    backgroundColor: '#2878C8',
    borderRadius: 21,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },

  nomeApp: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#2878C8',
  },

  slogan: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 6,
  },

  formulario: {
    width: '100%',
  },

  titulo: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#263238',
    marginBottom: 8,
  },

  subtitulo: {
    fontSize: 14,
    color: '#64748B',
    marginBottom: 25,
  },

  campoContainer: {
    marginBottom: 18,
  },

  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#35434D',
    marginBottom: 9,
  },

  input: {
    height: 54,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DCEBFA',
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 15,
    color: '#263238',
  },

  senhaContainer: {
    height: 54,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DCEBFA',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },

  inputSenha: {
    flex: 1,
    height: '100%',
    paddingHorizontal: 16,
    fontSize: 15,
    color: '#263238',
  },

  botaoOlho: {
    padding: 14,
  },

  botaoCadastrar: {
    height: 55,
    backgroundColor: '#2878C8',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },

  textoBotao: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
    marginTop: 25,
    gap: 5,
  },

  textoLogin: {
    color: '#64748B',
    fontSize: 13,
  },

  linkLogin: {
    color: '#2878C8',
    fontSize: 13,
    fontWeight: 'bold',
  },

  rodape: {
    textAlign: 'center',
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 35,
  },

});

export default styles;
