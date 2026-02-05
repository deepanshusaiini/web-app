export default function postsReducer(state: {
    posts: never[];
    error: null;
} | undefined, action: any): {
    posts: never[];
    error: null;
} | {
    state: {
        posts: never[];
        error: null;
    };
    posts?: never;
    error?: never;
} | {
    state: {
        posts: never[];
        error: null;
    };
    posts: any;
    error?: never;
} | {
    state: {
        posts: never[];
        error: null;
    };
    error: any;
    posts?: never;
};
//# sourceMappingURL=postsReducer.d.ts.map