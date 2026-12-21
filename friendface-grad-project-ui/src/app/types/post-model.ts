import { UUID } from "../services/uuid.type";

export interface PostModel {
    post_id: UUID;
    posted_by: UUID;
    date: string;
    content: string;
    likedBy: string[];
}