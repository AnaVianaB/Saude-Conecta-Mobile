
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F5F8FC',
  },

  cabecalho: {
    paddingTop: 55,
    paddingHorizontal: 25,
    paddingBottom: 30,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },

  botaoVoltar: {
    width: 42,
    height: 42,
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 18,
  },

  tituloCabecalho: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  subtituloCabecalho: {
    fontSize: 14,
    color: '#EAF3FC',
    marginTop: 6,
  },

  conteudo: {
    paddingHorizontal: 22,
    paddingTop: 25,
    paddingBottom: 35,
  },

  tituloSecao: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#263238',
    marginBottom: 13,
    marginTop: 15,
  },

  opcao: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    elevation: 2,
  },

  icone: {
    width: 43,
    height: 43,
    backgroundColor: '#DCEBFA',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 13,
  },

  infoOpcao: {
    flex: 1,
  },

  nomeOpcao: {
    color: '#263238',
    fontSize: 14,
    fontWeight: 'bold',
  },

  descricaoOpcao: {
    color: '#64748B',
    fontSize: 12,
    marginTop: 4,
  },

  cartao: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 17,
    elevation: 2,
  },

  linhaTitulo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
  },

  listaCores: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 22,
    paddingHorizontal: 5,
  },

  cor: {
    width: 39,
    height: 39,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },

  corSelecionada: {
    borderWidth: 3,
    borderColor: '#DCEBFA',
  },

  botaoSair: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F5DADA',
    borderRadius: 14,
    padding: 17,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    marginTop: 25,
  },

  textoSair: {
    color: '#DC4545',
    fontSize: 15,
    fontWeight: 'bold',
  },

  rodape: {
    textAlign: 'center',
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 25,
  },

});

export default styles;
