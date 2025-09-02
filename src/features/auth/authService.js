// src/features/auth/authService.js
import api from "../../api/axios";

export async function loginApi({ userName, password, branch_id = 1 }) {
  // login endpoint: POST https://quicks.ae/erp/api/Accounts/Login
  const url = "/api/Accounts/Login";
  const headers = { Tenant: "admin", Branch: "1" };

  const res = await api.post(url, { userName, password, branch_id }, { headers });
  // token path per spec: res.data.apiAuthTokens.token
  const token = res?.data?.apiAuthTokens?.token || res?.data?.token;
  return { token, raw: res.data };
}
