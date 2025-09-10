export class User {
    constructor(login, email, password) {
      this.login = login;
      this.password = password;
      this.email = email;
    }
}

const userBaseUrl = "http://localhost:5005/gateway/user";

export async function logUser(login, password) {
  let requestUrl = new URL(userBaseUrl);

  return await fetch(requestUrl.href, {
    method: "POST",
    mode: "cors",
    body: JSON.stringify({ login, password }),
  })
    .then((response) => {
      if (response.ok) {
        return response.json();
      }

      throw new Error("Failed to login");
    })
    .catch((error) => {
      console.log(error);
    });
}

export async function regUser(user) {
  let requestUrl = new URL(`${userBaseUrl}/register`);

  return await fetch(requestUrl.href, {
    method: "POST",
    mode: "cors",
    body: JSON.stringify(user),
  })
    .then((response) => {
      if (response.ok) {
        return response.json();
      }

      throw new Error("Failed to register");
    })
    .catch((error) => {
      console.log(error);
    });
}
