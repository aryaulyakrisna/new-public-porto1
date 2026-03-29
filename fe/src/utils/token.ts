export const getAccessToken = () => {
  return localStorage.getItem("token") || "";
};

export const saveAccessToken = (token: string) => {
  localStorage.setItem("token", token);
};

export const removeAccessToken = () => {
  localStorage.removeItem("token");
};
