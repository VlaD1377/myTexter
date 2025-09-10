// Todo: change after hostname set-up
const postBaseUrl = "http://localhost:5005/gateway/content/post";

export async function getPostAsync(id) {
  let requestUrl = new URL(postBaseUrl);

  requestUrl.searchParams.append("postId", id);

  let response = await fetch(requestUrl.href, {
    method: "GET",
    mode: "cors",
  })
    .then((response) => {
      if (response.ok) {
        return response.json();
      }

      throw new Error("Failed to get post by id");
    })
    .catch(console.error);

  return response;
}

export async function deletePost(id) {
  let requestUrl = new URL(postBaseUrl);

  requestUrl.searchParams.append("postId", id);

  return await fetch(requestUrl.href, {
    method: "DELETE",
    mode: "cors",
  })
    .then((response) => {
      if (response.ok) {
        return response.json();
      }

      throw new Error("Failed to delete post by id");
    })
    .catch((error) => {
      console.log(error);
    });
}

export async function createPost(post) {
  let requestUrl = new URL(postBaseUrl);

  return await fetch(requestUrl.href, {
    method: "POST",
    mode: "cors",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(post),
  })
    .then((response) => {
      if (response.ok) {
        return response.json();
      }

      throw new Error("Failed to create post");
    })
    .catch((error) => {
      console.log(error);
    });
}
export async function updatePost(post) {
  let requestUrl = new URL(postBaseUrl);

  return await fetch(requestUrl.href, {
    method: "PATCH",
    mode: "cors",
    body: JSON.stringify(post),
  })
    .then((response) => {
      if (response.ok) {
        return response.json();
      }

      throw new Error("Failed to update post");
    })
    .catch((error) => {
      console.log(error);
    });
}
