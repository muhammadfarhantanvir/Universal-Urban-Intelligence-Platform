import { ObjectType, Field, ID, registerEnumType } from '@nestjs/graphql'

export enum Role {
  ADMIN = 'admin',
  CITY_OFFICIAL = 'city_official',
  CITIZEN = 'citizen',
}

registerEnumType(Role, { name: 'Role' })

@ObjectType()
export class User {
  @Field(() => ID)
  id: string

  @Field()
  name: string

  @Field()
  email: string

  @Field(() => Role)
  role: Role
}

@ObjectType()
export class AuthPayload {
  @Field()
  token: string

  @Field(() => User)
  user: User
}
