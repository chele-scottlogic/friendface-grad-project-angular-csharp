import { UUID } from "../services/uuid.type";

export interface UserModel {
    id: UUID;
    name: string;
    avatar: string;
}
