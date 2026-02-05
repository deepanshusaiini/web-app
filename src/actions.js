// export const FETCH_USERS_REQUEST = 'FETCH_USERS_REQUEST';
// export const FETCH_USERS_SUCCESS = 'FETCH_USERS_SUCCESS';
// export const FETCH_USERS_FAILURE = 'FETCH_USERS_FAILURE;';

// export const fetchUSers = () => ({ type: FETCH_USERS_REQUEST })



export const fetchUsersRequest = () => ({ type: "FETCH_USERS_REQUEST" });
export const fetchUsersSuccess = (users) => ({
    type: "FETCH_USERS_SUCCESS",
    payload: users,
});
export const fetchUsersFailure = (error) => ({
    type: "FETCH_USERS_FAILURE",
    payload: error,
});

//posts saga

export const fetchPostsRequest = () => ({ type: "FETCH_POSTS_REQUEST" });
export const fetchPostsSuccess = (posts) => ({
    type: "FETCH_POSTS_SUCCESS",
    payload: posts,
});
export const fetchPostsFailure = (error) => ({
    type: "FETCH_POSTS_FAILURE",
    payload: error,
});

// export const TOGGLE_UPDATE = 'TOGGLE_UPDATE'

// export const toggleUpdate = () => ({
//     type: TOGGLE_UPDATE,
// })

// export const toggleSuccess=(value)=>({
//     type:'TOGGLE_SUCCESS',
//     payload:value
// })

export const UPDATE_INPUT = "UPDATE_INPUT";

export const updateInput = (isChecked) => {
    return {
        type: UPDATE_INPUT,
        payload: isChecked,
    };
};

// export const fetchAllRequest = () => ({
//     type: 'FETCH_ALL_REQUEST'
// })

// export const fetchAllSuccess = (users, posts, comments) => ({
//     type: 'FETCH_ALL_SUCCESS',
//     payload: { users, posts, comments }
// })

// export const fetchAllFailure = (error) => ({
//     type: 'FETCH__ALL_FAILURE',
//     payload: error
// })
