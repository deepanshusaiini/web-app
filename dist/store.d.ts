export default store;
declare const store: import("redux").Store<{
    toggleState: {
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
    inputState: {
        value: any;
    };
}, any, unknown> & {
    dispatch: any;
};
//# sourceMappingURL=store.d.ts.map