import request from '@/utils/request'

// 查询部门列表
export function listStudent(query) {
  return request({
    url: '/system/student/list',
    method: 'get',
  })
}
