import { UUID } from "../services/uuid.type";

export interface PostModel {
    postId: UUID;
    postedBy: UUID;
    date: string;
    content: string;
    likedBy: string[];
}