// // src/APIs/apiInstance.js
// const API_BASE_URL =
//   import.meta.env.MODE === "production"
//     ? import.meta.env.VITE_PRO_API_BASE_URL
//     : import.meta.env.VITE_DEV_API_BASE_URL;

// export default API_BASE_URL;
// src/APIs/apiInstance.js

const API_BASE_URL = import.meta.env.VITE_DEV_API_BASE_URL;
// const API_BASE_URL = "https://mock-api.example.com";
export default API_BASE_URL;
