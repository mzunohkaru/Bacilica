import z from 'zod'

export const CreateUserRequest = z.object({
  uid: z.string().uuid(),
  userName: z.string(),
  avatarUrl: z.string().nullish(),
  userType: z.union([
    z.literal('JUNIOR'),
    z.literal('SENIOR'),
    z.literal('PROFESSIONAL'),
    z.literal('ADMIN'),
  ]),
  invitedTicket: z.number().positive().default(0),
  invitedToken: z.string().nullish(),
  githubUrl: z.string().nullish(),
})

export type CreateUserRequest = z.infer<typeof CreateUserRequest>

export const GetUserRequest = z.object({
  uid: z.string().uuid(),
})

export type GetUserRequest = z.infer<typeof GetUserRequest>
