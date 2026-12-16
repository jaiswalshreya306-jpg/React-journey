
import { useState, useEffect } from "react";

function App(){
   const[user, setUser] = useState([]);
   const[name,setName] = useState("");

   useEffect(()=>{
      async function GithubProfile(){
         const response = await fetch("https://api.github.com/users");
         const data = await response.json();
         setUser(data);
      }

      GithubProfile();
   }, [])
    function handleChange(e){
      setName(e.target.value.toUpperCase())

    }

   return(
      <>
      <h1>GitHub user</h1>
      <input type="text" value={name} onChange={handleChange}></input>
      <div style={{display:"flex", justifyContent:"center", alignItems:"center", flexWrap:"wrap", gap:"10px"}}>
      {
         user.map(user=>(
            <img key={user.id} src={user.avatar_url} height={"100px"} width={"100px"} key={user.login}/>
         ))
      }
      </div>
      </>
   )
}

export default App;

  

