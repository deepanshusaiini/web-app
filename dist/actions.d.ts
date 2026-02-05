export function fetchUsersRequest(): {
    type: string;
};
export function fetchUsersSuccess(users: any): {
    type: string;
    payload: any;
};
export function fetchUsersFailure(error: any): {
    type: string;
    payload: any;
};
export function fetchPostsRequest(): {
    type: string;
};
export function fetchPostsSuccess(posts: any): {
    type: string;
    payload: any;
};
export function fetchPostsFailure(error: any): {
    type: string;
    payload: any;
};
export const UPDATE_INPUT: "UPDATE_INPUT";
export function updateInput(isChecked: any): {
    type: string;
    payload: any;
};
//# sourceMappingURL=actions.d.ts.map