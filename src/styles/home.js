
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F5F8FC',
  },

  cabecalho: {
    backgroundColor: '#2878C8',
    paddingTop: 55,
    paddingHorizontal: 25,
    paddingBottom: 35,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  saudacao: {
    color: '#DCEBFA',
    fontSize: 14,
  },

  nomeApp: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: 'bold',
    marginTop: 5,
  },

  botaoConfig: {
    width: 45,
    height: 45,
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },

  localizacao: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 22,
    marginTop: 22,
    padding: 16,
    borderRadius: 14,
    gap: 12,
    elevation: 2,
  },

  textoLocalizacao: {
    color: '#263238',
    fontSize: 14,
    fontWeight: 'bold',
  },

  textoRegiao: {
    color: '#64748B',
    fontSize: 12,
    marginTop: 3,
  },

  destaque: {
    backgroundColor: '#2878C8',
    marginHorizontal: 22,
    marginTop: 22,
    padding: 22,
    borderRadius: 18,
  },

  iconeDestaque: {
    width: 80,
    height: 72,
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },

  logoDestaque: {
    width: 68,
    height: 60,
  },

  tituloDestaque: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: 'bold',
  },

  descricaoDestaque: {
    color: '#EAF3FC',
    fontSize: 13,
    lineHeight: 20,
    marginTop: 9,
  },

  botaoDestaque: {
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 11,
    alignItems: 'center',
    marginTop: 20,
  },

  textoBotaoDestaque: {
    color: '#2878C8',
    fontSize: 14,
    fontWeight: 'bold',
  },

  secao: {
    paddingHorizontal: 22,
    marginTop: 28,
    marginBottom: 25,
  },

  tituloSecao: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#263238',
    marginBottom: 17,
  },

  grade: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },

  cartao: {
    backgroundColor: '#FFFFFF',
    width: '48%',
    minHeight: 145,
    padding: 16,
    borderRadius: 15,
    elevation: 2,
  },

  tituloCartao: {
    color: '#263238',
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 13,
  },

  descricaoCartao: {
    color: '#64748B',
    fontSize: 11,
    marginTop: 5,
    lineHeight: 16,
  },

  menuInferior: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    paddingBottom: 20,
    justifyContent: 'space-around',
    borderTopWidth: 1,
    borderTopColor: '#E2EAF2',
  },

  itemMenu: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },

  menuAtivo: {
    color: '#2878C8',
    fontSize: 11,
    fontWeight: 'bold',
  },

  textoMenu: {
    color: '#64748B',
    fontSize: 11,
  },

});

export default styles;
