export namespace data {
    let slides: {
        name: string;
        img: string;
    }[];
    let PostData: {
        name: string;
        profileImage: string;
        text: string;
        postImage: string;
    }[];
    let StoriesData: ({
        name: string;
        profileImage: string;
        storyImage: string;
        isCreateStory: boolean;
    } | {
        name: string;
        profileImage: string;
        storyImage: string;
        isCreateStory?: never;
    })[];
    let contactData: {
        name: string;
        img: string;
    }[];
    let MainData: ({
        img: string;
        text?: never;
    } | {
        img: string;
        text: string;
    })[];
}
//# sourceMappingURL=constants.d.ts.map