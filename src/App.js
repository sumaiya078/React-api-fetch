import React, { useState } from "react";
import "./App.css";

function App() {
  const [response, setResponse] = useState("Click a button to fetch data.");

  const fetchData = async (method, endpoint, body = null) => {
    const url = `https://jsonplaceholder.typicode.com${endpoint}`;
    const options = { method, headers: { "Content-Type": "application/json" } };
    if (body) options.body = JSON.stringify(body);
    try {
      const res = await fetch(url, options);
      const data = await res.json();
      setResponse(JSON.stringify(data, null, 2));
    } catch (err) {
      setResponse("Error: " + err.message);
    }
  };

  return (
    <div className="App">
      <h1>React API Fetcher</h1>
      <p>A simple interface to test JSONPlaceholder API endpoints.</p>

      <div className="card">
        <h2>API Endpoints</h2>
        <div className="button-group">
          <button onClick={() =>fetchData("GET", "/posts")}>GET /posts</button>
          <button onClick={() => fetchData("GET", "/posts/1")}>GET /posts/1</button>
          <button onClick={() => fetchData("GET", "/posts/1/comments")}>GET /posts/1/comments</button>
          <button onClick={() => fetchData("GET", "/comments?postId=1")}>GET /comments?postId=1</button>

          <button className="green" onClick={() => fetchData("POST", "/posts", { 
            title: "abc", body: "bar", userId: 1 })}>
            POST /posts</button>
          <button className="yellow" onClick={() => fetchData("PUT", "/posts/1", { id: 1,title: "updated", body: "new content", userId: 1, })}>
            PUT /posts/1</button>
          <button className="orange" onClick={() =>  fetchData("PATCH", "/posts/1", { title: "patched title" })}>
            PATCH /posts/1</button>
          <button className="red" onClick={() => fetchData("DELETE", "/posts/1")}>
            DELETE /posts/1</button>
        </div>
      </div>
    <div className="card">
        <h2>Response</h2>
        <pre>{response}</pre>
      </div>
    </div>
  );
}

export default App;
