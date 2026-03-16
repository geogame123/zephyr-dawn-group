export const API_BASE_URL = "";

export const API_ENDPOINTS = {
  POST_USERS_REGISTER: () => API_BASE_URL + "/api/users/register",
  POST_USERS_LOGIN: () => API_BASE_URL + "/api/users/login",
  POST_SOCIAL_CONNECT: () => API_BASE_URL + "/api/social/connect",
  POST_ANALYSIS_START: () => API_BASE_URL + "/api/analysis/start",
  GET_ANALYSIS_STATUS: () => API_BASE_URL + "/api/analysis/status",
  GET_ANALYSIS_ANALYSIS_ID_RESULTS: (analysis_id) => API_BASE_URL + "/api/analysis/" + analysis_id + "/results",
  GET_ANALYSIS_HISTORY: () => API_BASE_URL + "/api/analysis/history"
};
