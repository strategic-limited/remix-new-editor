import { action } from 'mobx';
import ProjectStore from './project.store';

export default class PresetStore extends ProjectStore {
  @action
  save = async (type, url, name) => {
    try {
      if (this.currentUser.authorityLevel === 0) {
        const data = await this.request(
          '/api/presets',
          {
            method: 'POST',
            headers: {
              'on-behalf': this.currentUser.id,
            },
            body: {
              data: JSON.stringify(this.projectData),
              type,
              url,
              name,
            },
          });
        return data;
      } else {
        throw new Error('Access denied');
      }
    } catch (e) {
      throw new Error(e.message);
    }
  };
}
