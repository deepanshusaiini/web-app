export default function userReducer(state: {
    users: never[];
    posts: never[];
    comments: never[];
    loading: boolean;
    error: null;
} | undefined, action: any): {
    loading: boolean;
    users: any;
    posts: any;
    comments: any;
    error: null;
} | {
    loading: boolean;
    error: any;
    users: never[];
    posts: never[];
    comments: never[];
};
//# sourceMappingURL=toggleReducer.d.ts.map