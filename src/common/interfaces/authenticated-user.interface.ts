import { RoleEnum } from '../../roles/enums/role.enum';

export interface AuthenticatedUser {
    id: number;
    email: string;
    role: RoleEnum;
}
