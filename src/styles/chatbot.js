
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F8FC',
  },

  header: {
    backgroundColor: '#2878C8',
    paddingHorizontal: 20,
    paddingVertical: 18,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 3,
  },

  headerIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.20)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  headerInfo: {
    marginLeft: 13,
  },

  headerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },

  headerSubtitle: {
    color: '#DCEBFA',
    fontSize: 12,
    marginTop: 4,
  },

  chat: {
    flex: 1,
  },

  chatContent: {
    padding: 18,
    paddingBottom: 25,
  },

  dateText: {
    textAlign: 'center',
    color: '#94A3B8',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1,
    marginBottom: 22,
  },

  messageRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginBottom: 17,
  },

  userRow: {
    justifyContent: 'flex-end',
  },

  botAvatar: {
    width: 34,
    height: 34,
    borderRadius: 12,
    backgroundColor: '#DCEBFA',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 9,
  },

  userAvatar: {
    width: 34,
    height: 34,
    borderRadius: 12,
    backgroundColor: '#2878C8',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 9,
  },

  messageBubble: {
    maxWidth: '78%',
    padding: 14,
    borderRadius: 17,
  },

  botBubble: {
    backgroundColor: '#FFFFFF',
    borderBottomLeftRadius: 4,
    borderWidth: 1,
    borderColor: '#E5EDF5',
  },

  userBubble: {
    backgroundColor: '#2878C8',
    borderBottomRightRadius: 4,
  },

  messageText: {
    color: '#35434D',
    fontSize: 14,
    lineHeight: 21,
  },

  userText: {
    color: '#FFFFFF',
  },

  quickQuestions: {
    marginTop: 12,
    marginLeft: 43,
  },

  quickTitle: {
    color: '#64748B',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 0.7,
    marginBottom: 12,
  },

  questionButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#C9DDF1',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginBottom: 9,
  },

  questionText: {
    color: '#2878C8',
    fontSize: 13,
    fontWeight: '600',
  },

  inputArea: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#E5EDF5',
  },

  input: {
    flex: 1,
    minHeight: 46,
    maxHeight: 100,
    backgroundColor: '#F1F5F9',
    borderRadius: 15,
    paddingHorizontal: 15,
    paddingVertical: 12,
    color: '#263238',
    fontSize: 14,
  },

  sendButton: {
    width: 46,
    height: 46,
    backgroundColor: '#2878C8',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },

  sendButtonDisabled: {
    backgroundColor: '#A9C8E6',
  },
});

export default styles;
