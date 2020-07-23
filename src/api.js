import axios from 'axios';

const baseAPI = '/api';

const api = {
  getLoggedIn() {
    return new Promise((resolve, reject) => {
      axios.get(`${baseAPI}`)
        .then(response => resolve(response.data))
        .catch(err => {
          reject(err);
        });
    });
  },
  getUser() {
    return new Promise((resolve, reject) => {
      axios.get(`${baseAPI}/user`)
        .then(response => resolve(response.data))
        .catch(err => {
          reject(err);
        });
    });
  },
  postUserUpdate(obj) {
    return new Promise((resolve, reject) => {
      axios.post(`${baseAPI}/updateUser`, obj)
      .then(response => resolve(response.data))
      .catch(err => {
        reject(err);
      });
    });
  }
};

export default api;