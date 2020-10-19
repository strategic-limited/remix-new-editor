import { action, observable } from 'mobx';
import { socket } from '../socket-io';

export default class SocketStore {
  @observable countVoiceRes = 0;

  @action
  setCountVoice = (value) => {
    if (value === undefined) {
      this.countVoiceRes += 1;
    } else {
      this.countVoiceRes = value;
    }
  };

  @action
  subscribeToSocketEvent = (eventType, handler) => {
    socket.instance.on(eventType, (event) => handler(event));
  }

  @action
  unsubscribeToSocketEvent = (eventType, handler) => {
    socket.instance.removeListener(eventType, handler);
  }
}
