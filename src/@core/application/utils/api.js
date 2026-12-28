import axios from "axios";
import Cookies from "js-cookie";
import { toast } from "react-toastify";

export const api = axios.create({
  baseURL: "https://api.uzstd.ccenter.uz/api/v1",
  timeout: 60000,
});

export const IMG_URL= "https://storage.googleapis.com/telecom2003"

// Query values must go through `params`, never into the path
export const isSafePath = (url = "") => !/\.\.|%2e|[?#\\\x00-\x20\x7f]/i.test(url);

// Interceptor for all api request
api.interceptors.request.use(
  function (config) {
    // ids come from the address bar; block "../" from steering the token to another endpoint
    if (!isSafePath(config.url)) {
      return Promise.reject(new Error("Нотўғри сўров манзили"));
    }
    const token = Cookies.get("access_token");
    config.headers = {
      ...(token && { Authorization: `Bearer ${token}` }),
      "Content-Type": "application/json",
      Accept: "application/json",
      ...config.headers,
    };

    return config;
  },
  function (error) {
    toast.error(error.message, {
      position: "bottom-right",
      hideProgressBar: false,
    });

    return Promise.reject(error);
  }
);

// Interceptor for all api response
api.interceptors.response.use(
  function (response) {
    return response;
  },
  function (error) {
    if (!error.response) {
      error["response"] = {
        data: {
          errors: [
            {
              message:
                "Проверьте подключение к Интернету или Сервер не отвечает",
            },
          ],
        },
      };

      return Promise.reject(error);
    }
    if (error.response.status === 403) {
      return (
        toast.error(error.response.data.message, {
          position: "bottom-right",
          hideProgressBar: false,
        }),
        Cookies.remove("access_token"),
        Cookies.remove("role"),
        window.location.reload()
      );
    }
    if (error.response.status === 400) {
      return toast.warn(error.response.data.message, {
        position: "bottom-right",
        hideProgressBar: false,
      });
    }
    if (error.response.status === 422) {
      return toast.warn(error.response.data.message, {
        position: "bottom-right",
        hideProgressBar: false,
      });
    }
    if (error.response.status === 401) {
      return toast.error(error.response.data.message, {
        position: "bottom-right",
        hideProgressBar: false,
      });
    }

    return toast.error(error.response.data.message, {
      position: "bottom-right",
      hideProgressBar: false,
    });
  }
);
