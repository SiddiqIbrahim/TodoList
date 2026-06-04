import React, { useEffect, useState } from "react";
import axios from "axios";
function App() {
  const [getData, setGetData] = useState([]);
  const [postData, setPostData] = useState("");
  useEffect(() => {
    axios
      .get("http://localhost:3000/api/auth/get")
      .then((response) => {
        setGetData(response.data);
        localStorage.setItem(
          "todos",
          JSON.stringify(response.data)
      )
      })
      .catch((error) => console.log(error));      
  }, []);

  const handleClick = async () => {
    try {
      await axios.post("http://localhost:3000/api/auth/post", {
        text: postData,
      });
      fetch("http://localhost:3000/api/auth/get")
        .then((response) => {
          return response.json();
        })
        .then((data) => setGetData(data));
    } catch (error) {
      console.log(error);
    }
    setPostData("");
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/api/auth/${id}`);
      setGetData(getData.filter((item) => item.id !== id));
      fetch("http://localhost:3000/api/auth/get")
        .then((response) => {
          return response.json();
        })
        .then((data) => setGetData(data));
    } catch (error) {
      console.log(error);
    }
  };

  const handleUpdate = async (id, text) => {
    try {
      const newText = prompt("Enter Your Text", text)
      if(!newText)return
      await axios.patch(`http://localhost:3000/api/auth/${id}`,{text:newText});

        const response = await axios.get("http://localhost:3000/api/auth/get")
        setGetData(response.data)
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="mx-150 mt-5">
      <div className="my-4 justify-center">
        <input
          type="text"
          className="border-2"
          name="text"
          placeholder="Add your Todo"
          value={postData}
          onChange={(e) => {
            setPostData(e.target.value);
          }}
        />
        <button
          className="border-4 bg-blue-800 text-white rounded-lg p-2 px-4"
          onClick={handleClick}
        >
          Add
        </button>
      </div>

      {getData &&
        getData.map((item) => (
          <div key={item.id}>
            {item.text}
            <button
              className="mx-2 border-4 bg-green-800 text-white rounded-lg p-2 px-4"
              onClick={() => handleUpdate(item._id, item.text)}
            >
              Edit
            </button>
            <button
              className="border-4 bg-red-800 text-white rounded-lg p-2 px-4"
              onClick={() => handleDelete(item._id)}
            >
              Delete
            </button>
          </div>
        ))}
    </div>
  );
}

export default App;
