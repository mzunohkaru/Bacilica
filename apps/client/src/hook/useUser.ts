import useSWRMutation from 'swr/mutation'

import { getFetcher, postFetcher } from '@/lib/fetch'
import type { GetUserRequest } from '@repo/schema/src/server'
import type { UserDTO } from '@repo/schema/src/DTO'

const url = 'http://localhost:3000/api/users'

const fetcher = async (url: string) => {
  try {
    const res = await getFetcher<UserDTO[]>(url)
    return res
  } catch (error) {
    console.log(error)
    throw error
  }
}

const createFetcher = async (url: string) => {
  try {
    const res = await postFetcher<UserDTO, GetUserRequest>(url, {
      uid: '1',
    })
    return res
  } catch (error) {
    console.log(error)
    throw error
  }
}

export function useUser() {
  const {
    data: userData,
    trigger: fetchUser,
    isMutating,
    error,
  } = useSWRMutation(url, fetcher, {
    onSuccess: data => {
      console.log('success', data)
    },
    onError(err, _, __) {
      console.log('error', err)
    },
  })

  const { data: createUserData, trigger: createUser } = useSWRMutation(
    url,
    createFetcher,
    {
      onSuccess: data => {
        console.log('success', data)
      },
      onError(err, _, __) {
        console.log('error', err)
      },
    },
  )

  return {
    userData,
    fetchUser,
    isMutating,
    error,
    createUserData,
    createUser,
  }
}
