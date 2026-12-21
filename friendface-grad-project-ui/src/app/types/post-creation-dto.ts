import { UUID } from "../services/uuid.type";

export interface PostCreationDTO {
    userId: UUID;
    content: string;
}