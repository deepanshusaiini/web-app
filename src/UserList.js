import { useEffect } from "react";
import { useDispatch,useSelector} from "react-redux";
import { fetchUsersRequest, fetchPostsRequest } from "./actions";
import userReducer from "./toggleReducer";


function UserList() {

    const dispatch = useDispatch();

    const { users=[] } = useSelector(state => state.usersState)

    const usersState=useSelector(state=>state.usersState)
    console.log('usersState==>',usersState);

    const { posts=[]} = useSelector(state => state.postsState)

    useEffect(() => {
        dispatch(fetchUsersRequest());
        dispatch(fetchPostsRequest());
    }, [dispatch])



    console.log("its true")


    // if (loading) return <p>loading Api...</p>
    // if (error) return <p>Error:{error}</p>

    return (
        <div>

            {/* <button onClick={}>value Change</button> */}
            <h2>User List from Api</h2>
            <ul>
            {users.map((u) => (
        <li key={u.id}>{u.name}</li>
      ))}
            </ul>

            <br />

            <h2>Posts List from Api</h2>

            <ul>
                {posts.map(p => <li key={p.id}>{p.id}-{p.title}</li>)}
            </ul>

            <br />

        </div>
    );
}
export default UserList;




// import { useDispatch, useSelector } from "react-redux";
// import { toggleUpdate, updateInput } from "./actions";
// import { useState } from "react";

// function UserList() {

//     const dispatch = useDispatch();
//     const active = useSelector((state) => state.toggleState.active)


//     const value = useSelector((state) => state.inputState.value)
//     console.log(value)
//     return (
//         <div>


            
//             <h2>value:{active ? 'true' : 'false'}</h2>

//             <button onClick={() =>
//                 dispatch(toggleUpdate())
//             }>Toggle</button>


//             <input
//                 type='checkbox'
//                 value={value}
//                 onChange={(e) => dispatch(updateInput(e.target.checked))}
//             >
//             </input>
//             <br />
//             type:{value}
//         </div>
//     );
// }
// export default UserList;