import { useEffect } from "react";

function Home() {

  useEffect(() => {
    if(!localStorage.getItem("userId")){
      window.location = "/login";
    }
  }, []);

  return (
    <div>
      <h2>Home</h2>

      <a href="/profile">Profile</a>

      <br/><br/>

      <button onClick={()=>{
        localStorage.clear();
        window.location = "/login";
      }}>
        Logout
      </button>
    </div>
  );
}

export default Home;