import {
  Column,
  CreateDateColumn,
  Entity,
  JoinTable,
  ManyToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Roles } from './role.entity';

@Entity({
  name: 'jwt_user',
})
export class Auth {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  username: string;

  @Column()
  password: string;

  @Column({
    unique: true,
    type: 'varchar',
    length: 100,
  })
  email: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  //   @ManyToMany(() => Permission)
  //   @JoinTable({
  //     name: 'user_permissions',
  //   })
  //   permissions: Permission[];

  @ManyToMany(() => Roles)
  @JoinTable({
    name: 'user_roles',
  })
  roles: Roles[];
}
