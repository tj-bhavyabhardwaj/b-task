import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { User } from "./User";

export enum Status {
    TODO = "TODO",
    IN_PROGRESS = "IN_PROGRESS",
    DONE = "DONE"
}

@Entity()
export class Task {

    @PrimaryGeneratedColumn("uuid")
    id: string;

    @Column({ type: "varchar" })
    title: string;

    @Column({ type: "text" })
    description: string;

    @Column({
        type: "enum",
        enum: Status,
        default: Status.TODO
    })
    status: Status;

    @CreateDateColumn({ type: "timestamp" })
    createdAt: Date;

    @Column({ type: "uuid" })
    userId: string;

    @ManyToOne(() => User, user => user.tasks)
    @JoinColumn({ name: "userId" })
    user: User;

}