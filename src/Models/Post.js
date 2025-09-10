export class Post
{
    constructor(creatorId, postId, parentId, postTime, text, likes, dislikes, imagePath) {
        this.creatorId = creatorId;
        this.postId = postId;
        this.parentId = parentId;
        this.postTime = postTime;
        this.text = text;
        this.likes = likes;
        this.dislikes = dislikes;
        this.imagePath = imagePath;
    }
}