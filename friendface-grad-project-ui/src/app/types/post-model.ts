export interface PostModel {
    id: `${string}-${string}-${string}-${string}-${string}`;
    postedById: `${string}-${string}-${string}-${string}-${string}`;
    date: string;
    content: string;
    likedBy: string[];
}