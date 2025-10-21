import request from '@/utils/request'

export function login(data) {
  return request({
    url: '/user/login',
    method: 'post',
    data
  })
}

export function getInfo(token) {
  return request({
    url: '/user/getInfo',
    method: 'get',
    params: { token }
  })
}

export function logout() {
  return request({
    url: '/user/loginout',
    method: 'post'
  })
}

/* 获取所有用户信息 */
export function getAllUsers() {
return request({
url: '/user/getAllUsers',
method: 'post'
})
}
/*删除用户信息*/
export function deleteUserById(userId) {
  return request({
    url: '/user/deleteUserById',
    method: 'get',
    params: { userId }
  })
}
/*添加用户信息*/
export function addUser(data) {
  return request({
    url: '/user/addUser',
    method: 'post',
    data
  })
}

