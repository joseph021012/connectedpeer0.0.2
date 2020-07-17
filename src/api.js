const baseAPI = '/api';

const api = {
  getLoggedIn() {
    return new Promise((resolve, reject) => {
      fetch(`${baseAPI}`)
        .then(response => response.json())
        .then(json => resolve(json))
        .catch(err => {
          reject(err);
        });
    });
  },
  getDashboard() {
    return new Promise((resolve, reject) => {
      fetch(`${baseAPI}/dashboard`)
        .then(response => response.json())
        .then(json => resolve(json))
        .catch(err => {
          reject(err);
        });
    });
  }
};

export default api;