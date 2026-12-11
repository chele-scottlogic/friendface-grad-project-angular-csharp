import { UUID } from "../services/uuid.type";

export interface PostModel {
    id: UUID;
    postedById: UUID;
    date: string;
    content: string;
    likedBy: string[];
}