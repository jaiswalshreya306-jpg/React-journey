
import { useState, useEffect } from "react";

function App(){
   const[user, setUser] = useState([]);

   useEffect(()=>{
      async function GithubProfile(){
         const response = await fetch("https://api.github.com/users");
         const data = await response.json();
         setUser(data);
      }

      GithubProfile();
   }, [])

   return(
      <>
      <h1>GitHub user</h1>
      <div style={{display:"flex", justifyContent:"center", alignItems:"center", flexWrap:"wrap", gap:"10px"}}>
      {
         user.map(user=>(
            <img key={user.id} src={user.avatar_url} height={"100px"} width={"100px"}/>
         ))
      }
      </div>
      </>
   )
}

export default App;
