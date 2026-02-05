import { UPDATE_INPUT } from "../actions";

const initialState ={
    value:''
}

export default function inputReducer(state = initialState, action) {
//    console.log('pyload,',action.payload)
    switch (action.type) {

        case UPDATE_INPUT:
            return{...state,value:action.payload}

        default:
            return state;
    }
}
