import previous from "../assets/previous.svg";
import next from "../assets/next.svg";
import style from "../styles/ViewPosts.module.css";
import CommentSection from "./CommentSection/CommentSection";
import Post from "./Post";
import { getPostAsync } from "../Services/PostService";
import { getCommentsByPostIdAsync } from "../Services/CommentService";
import { useParams } from "react-router-dom";
import RecomendationSelector from "./RecomendationSelector/RecomendationSelector";
import React from "react";

function withParams(Component) {
  return (props) => <Component {...props} params={useParams()} />;
}

class ViewPost extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      data: [],
      postFetched: false,
      postId: this.props.params.postId,
    };
  }

  async componentDidMount() {
    const postData = await getPostAsync(this.state.postId);
    const comments = await getCommentsByPostIdAsync(this.state.postId);
    // SetState triggers re-render, so fetched data can be used to render this component.
    this.setState({
      postData: postData,
      comments: comments,
      postFetched: true,
    });
  }

  componentWillUnmount() {
    this.state = {
      data: [],
      postFetched: false,
      postId: this.props.params.postId,
    };
  }

  render() {
    if (this.state.postFetched == false) {
      return <h1>Loading</h1>;
    }

    // perfectly nextPostId is next recommendation
    let nextPostId = parseInt(this.state.postId) + 1;
    let prevPostId = parseInt(this.state.postId) - 1;

    return (
      <div className={style.container}>
        <RecomendationSelector />

        <div className={style.post}>
          <img
            className={style.arrow}
            src={previous}
            alt="Previous Post"
            onClick={(event) => {
              window.location.replace("/post/" + prevPostId);
            }}
          />

          {this.state.postFetched && (
            <Post postId={this.state.postId} postData={this.state.postData} />
          )}

          <img
            className={style.arrow}
            src={next}
            alt="Next Post"
            onClick={(event) => {
              window.location.replace("/post/" + nextPostId);
            }}
          />
        </div>
        <CommentSection comments={this.state.comments} />
      </div>
    );
  }
}

export default withParams(ViewPost);
