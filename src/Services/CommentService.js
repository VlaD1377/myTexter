const postBaseUrl = "http://localhost:5005/gateway/content/comment";

export async function getCommentsByPostIdAsync(postId) {
  let requestUrl = new URL(postBaseUrl + "/post");
  requestUrl.searchParams.append("postId", postId);

  let response = await fetch(requestUrl.href, {
    method: "GET",
    mode: "cors",
  })
    .then((response) => {
      if (response.ok) {
        return response.json();
      }

      throw new Error("Failed fetch comments");
    })
    .catch(console.error);

  return response;
}

export async function deleteComment(commentId) {
  return await fetch({
    url: "api/content/Comment/DeleteComment",
    method: "DELETE",
    body: JSON.stringify(commentId),
  }).then((data) => data.json());
}

export async function createComment(comment) {
  return await fetch({
    url: "api/content/Comment/GetCommentById",
    method: "INSERT",
    body: JSON.stringify(comment),
  }).then((data) => data.json());
}
export async function updateComment(comment) {
  return await fetch({
    url: "api/content/Comment/GetCommentById",
    method: "PUT",
    body: JSON.stringify(comment),
  }).then((data) => data.json());
}
