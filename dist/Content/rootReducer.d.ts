export default rootReducer;
declare const rootReducer: import("redux").Reducer<{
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
}, any, Partial<{
    toggleState: {
        users: never[];
        posts: never[];
        comments: never[];
        loading: boolean;
        error: null;
    } | undefined;
    inputState: {
        value: string;
    } | undefined;
}>>;
//# sourceMappingURL=rootReducer.d.ts.map