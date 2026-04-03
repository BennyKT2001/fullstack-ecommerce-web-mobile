import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  withCredentials: true, // Include cookies in requests
});

export default api;

//! This is the api file that will be used to make requests to the backend. It is a wrapper around the axios library that will be used to make requests to the backend. It is a single source of truth for all the requests that will be made to the backend. It is also a place where we can set up interceptors for the requests and responses, which can be used to handle errors and to set up authentication tokens.