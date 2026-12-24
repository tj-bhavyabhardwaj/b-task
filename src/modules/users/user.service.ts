import AppDataSource from "../../data-source";
import { User } from "../../entities/User";
import { ConflictError } from "../../errors";

export const UserRepository = AppDataSource.getRepository(User);

export const UserService = {
    async createUser(name: string, email: string) {

        if(await UserRepository.findOne({where: {email}})){
            throw new ConflictError("User already exists");
        }
        const user = UserRepository.create({name, email});
        await UserRepository.save(user);
        return user;
    },

    async getAllUsers() {
        return await UserRepository.find();
    }
}