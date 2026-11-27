
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F5F8FC',
  },

  conteudo: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 28,
    paddingVertical: 35,
  },

  logoContainer: {
    alignItems: 'center',
    marginBottom: 42,
  },

  logo: {
    width: 120,
    height: 110,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },

  logoImagem: {
    width: 120,
    height: 110,
  },

  nomeApp: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#2878C8',
    letterSpacing: 0.3,
  },

  slogan: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 8,
    textAlign: 'center',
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
    marginBottom: 30,
  },

  campoContainer: {
    marginBottom: 20,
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

  esqueciSenha: {
    alignSelf: 'flex-end',
    marginBottom: 25,
  },

  textoEsqueci: {
    color: '#2878C8',
    fontSize: 13,
    fontWeight: '600',
  },

  botaoEntrar: {
    height: 55,
    backgroundColor: '#2878C8',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  textoBotao: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

  cadastroContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
    marginTop: 27,
    gap: 5,
  },

  textoCadastro: {
    color: '#64748B',
    fontSize: 13,
  },

  linkCadastro: {
    color: '#2878C8',
    fontSize: 13,
    fontWeight: 'bold',
  },

  rodape: {
    textAlign: 'center',
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 45,
  },

});

export default styles;
