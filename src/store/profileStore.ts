import { makeAutoObservable } from 'mobx';
import { IProfile } from '../models/profile';

class ProfileStore {
  id: string = '';
  email: string = '';

  constructor() {
    makeAutoObservable(this);
  }

  async load({ id, email }: IProfile) {
    this.id = id;
    this.email = email;
  }

  reset() {
    this.id = '';
    this.email = '';
  }
}

const profileStore = new ProfileStore();

export default profileStore;
