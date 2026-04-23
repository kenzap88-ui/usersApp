import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Users() {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);

  const navigate = useNavigate();
  const limit = 6;

  useEffect(() => {
    fetch(`https://dummyjson.com/users?limit=${limit}&skip=${(page - 1) * limit}`)
      .then(res => res.json())
      .then(data => setUsers(data.users));
  }, [page]);

  return (
    <div style={{padding: "30 px"}}>
       <h2>Users</h2>
       <div 
       style={{
        
        display:"grid",gridTemplateColumns:"repeat(3,1fr)"}}>
       {users.map((user)=>(
        <div key = {user.id }
        onClick={()=>navigate(`/user/${user.id}`)}
        
        >
          <img src ={user.image}/>
          <p>{user.firstName} {user.lastName}</p>
        </div>
       ))}
       <div >
        <button onClick={()=>setPage(page-1)}>Prev</button>
       <span>Page {page}</span>
       <button onClick={()=>setPage(page+1)}>Next</button>
       </div>
      
    </div>
    
    </div>
    
  );
}

export default Users;