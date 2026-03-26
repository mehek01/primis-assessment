import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './interfaces/user.interface';

@Injectable()
export class UsersService {
    private users: User[] = [];
    private idCounter = 1;

    create(createUserDto: CreateUserDto) {
        const newUser: User = {
            id: this.idCounter++,
            ...createUserDto,
            created_at: new Date(),
            modified_at: new Date(),
            deleted_at: null,
        };

        this.users.push(newUser);
        return newUser;
    }

    findAll() {
        return this.users.filter(user => !user.deleted_at);
    }

    findOne(id: number) {
        return this.users.find(user => user.id === id);
    }

    update(id: number, updateUserDto: UpdateUserDto) {
        const user = this.findOne(id);
        if (!user) return null;

        Object.assign(user, updateUserDto);
        user.modified_at = new Date();

        return user;
    }

    softDelete(id: number) {
        const user = this.findOne(id);
        if (!user) return null;

        user.deleted_at = new Date();
        return { message: 'User soft deleted' };
    }

    hardDelete(id: number) {
        this.users = this.users.filter(user => user.id !== id);
        return { message: 'User permanently deleted' };
    }
}