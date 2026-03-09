import axios from "axios";

const createApi = () =>
  axios.create({
    baseURL: "https://30f20e597e7a4345.mokky.dev",
    headers: {
      "Content-Type": "application/json",
    },
  });

const classicApi = createApi();

export { classicApi };
