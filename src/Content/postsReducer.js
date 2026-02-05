// import { FETCH_USERS_REQUEST, FETCH_USERS_SUCCESS, FETCH_USERS_FAILURE } from "../actions";

const initialState = {
    posts:[],
    error: null,
};

export default function postsReducer(state=initialState, action) {

    switch (action.type) {
        case 'FETCH_POSTS_REQUEST':
            return { state };

        case 'FETCH_POSTS_SUCCESS':
            return { state, posts: action.payload }

        case 'FETCH_POSTS_FAILURE':
            return { state,error: action.payload };
        default:
            return state;
    }
}

