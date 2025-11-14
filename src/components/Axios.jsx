import React, { useState } from 'react'
import axios from 'axios'


const Axios = () => {
    
    const [posts, setPosts] = useState([]);
  const [postTitle, setPostTitle] = useState('')
    const [postBody, setPostBody] = useState('')
    const [comment, setComment] = useState ([]);
    const [commentPost, setCommentPost] = useState([]);
    const [name, setName] = useState("");
    const [age, setAge] = useState(null);
   
    const fetchuserPosts = async () =>{
        const response = await axios.get('https://jsonplaceholder.typicode.com/posts')
        setPosts(response.data)
    }

    const fetchuserPostsTwo = async () =>{
        const response = await axios.get('https://jsonplaceholder.typicode.com/posts/1')
        setPostBody(response.data.body)
        setPostTitle(response.data.title)
    }

    const createUserPost = async (e)=>{
      e.preventDefault ();
      const userId = 1;
      const title = postTitle;
      const body = postBody;
      const data = { title, body, userId }

        const res = await axios.post('https://jsonplaceholder.typicode.com/posts', data)
        console.log(res)

        
    }

    const fetchuserPostsThree = async () =>{
      const response = await axios.get('https://jsonplaceholder.typicode.com/posts/1/comments')
      setComment(response.data)
    }

    const fetchuserPostsFour = async () =>{
      const response = await axios.get('https://jsonplaceholder.typicode.com/comments?postId=1')
      setCommentPost(response.data)
    }

    const getAge = async (name) => {
      event.preventDefault();
      try {
        const res = await axios.get(`https://api.agify.io?name=${name}`);
        setAge(res.data.age);
        console.log(res.data);
      } catch (err) {
        console.error(err);
      }
    };

  return (
    <>
        {/* <button onClick={fetchuserPosts}>click</button>

        {posts.slice(0, 7).map((post, index)=>{
                return(
                    <div key={index}>
                        <h2>{post.title}</h2>
                        <p>{post.body}</p>
                    </div>
                )})}

        <form onSubmit={createUserPost}>
          <div className="">
            <label>Title </label>
            <input type="text"
            placeholder='title' 
            onChange={(e)=> setPostTitle(e.target.value)}/>
          </div>
          <div className="">

          </div>
          <div className="">
            <label>Post </label>
            <input type="text" 
            placeholder='post'
            onChange={(e)=>setPostBody(e.target.value)}/>
          </div>
          <button> submit</button>
        </form>

        <button onClick={fetchuserPostsTwo}>Fetch user post</button>

        <h1>{postTitle}</h1>
       <p>{postBody}</p>

        <button onClick={fetchuserPostsThree}>Fetch user post three</button>

        {
          comment.slice(0, 2).map((post, id)=>{
              return(
                <div key={id}>
                    <h2>{post.name}</h2>
                    <b>{post.email}</b>
                </div>
              )
          })
        }

        <button onClick={fetchuserPostsFour}>Fetch user post four</button>

        {
          commentPost.slice(0, 2).map((post, id)=>{
              return(
                <div key={id}>
                    <h2>{post.name}</h2>
                    <p>{post.body}</p>
                </div>
              )
          })
        } */}

      <div>
        <form onSubmit={()=>getAge(name)}>
          <label>Name : </label>
          <input
            type="text"
            placeholder="Enter a name"
            onChange={(e) => setName(e.target.value)}/>
        <button type="submit">Search</button>
        </form>

      {age && (
        <p>
           <b>{name}</b> is : {age} years old
        </p>
      )}
    </div>

    {/* <div>
      <input type="text" placeholder='Name'/>
      <button>Click</button>
    </div> */}

    </>
  )
}

export default Axios