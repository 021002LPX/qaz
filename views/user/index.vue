<template>
  <div>
    <el-button type="primary" icin="el-icon-user" @click="openForm">添加</el-button>
    <el-table :data="tableData" border style="width: 100%">
      <el-table-column fixed prop="id" label="编号" width="80">
      </el-table-column>
      <el-table-column prop="username" label="用户名" width="100">
      </el-table-column>
      <el-table-column prop="password" label="密码" width="100">
      </el-table-column>
      <el-table-column prop="name" label="真实姓名" width="120">
      </el-table-column>
      <el-table-column prop="gender" label="性别" width="100">
      </el-table-column>
      <el-table-column prop="telephone" label="联系方式" width="150">
      </el-table-column>
      <el-table-column prop="flag" label="职位" width="150">
        <template slot-scope="scope">
          <span v-show="scope.row.flag==1">系统管理员</span>
          <span v-show="scope.row.flag==0">宿舍管理员</span>
        </template>
      </el-table-column>
      <el-table-column fixed="right" label="操作" width="200">
        <template slot-scope="scope">
          <el-button type="text" size="small" @click="handlelerEdit(scope.row)">编辑</el-button>
          <el-button type="danger" size="small" @click="handlerDelete(scope.$index,scope.row.id)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    <!-- 添加或者编辑用户对话框 -->
    <el-dialog :title="title" :visible.sync="isVisible">
      <el-form ref="ruleForm" :model="ruleForm" label-width="100px" class="demo-ruleForm">
        <el-form-item label="用户名" prop="username">
          <el-input v-model="ruleForm.username" />
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input v-model="ruleForm.password" />
        </el-form-item>
        <el-form-item label="真实姓名" prop="name">
          <el-input v-model="ruleForm.name" />
        </el-form-item>
        <el-form-item label="性别" prop="gender">
          <el-radio-group v-model="ruleForm.gender">
            <el-radio label="男" value="男" />
            <el-radio label="女" vlaue="女" />
          </el-radio-group>
        </el-form-item>
        <el-form-item label="手机号" prop="telephone">
          <el-input v-model="ruleForm.telephone" />
        </el-form-item>
        <el-form-item label="职位" prop="flag">
          <el-select v-model="ruleForm.flag" placeholder="请选择职务">
            <el-option label="宿舍管理员" value="0" />
            <el-option label="系统管理员" value="1" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="submitUser('ruleForm')">提交</el-button>
          <el-button @click="resetForm('ruleForm')">重置</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>
  </div>
</template>

<script>
  import {
    getAllUsers,
    deleteUserById,
    addUser
  } from '@/api/user'
  export default {
    data() {
      return {
        tableData: [],
        title: '',
        isVisible: false,
        ruleForm: {
          username: '',
          password: '',
          name: '',
          gender: '',
          telephone: '',
          flag: '',
          id: ''
        }
      }
    },
    // 钩子函数：发送请求获取服务器端数据
    mounted() {
      getAllUsers().then(res => {
        this.tableData = res.data
      })
    },

    methods: {
      handlerDelete(index, userId) {
        const self = this
        self.$confirm('你确定要删除吗?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          // 真正执行删除的方法
          deleteUserById(userId).then(res => {
            if (res.status) {
              self.$message({
                type: 'success',
                message: res.message,
                duration: 2000,
                onClose: function() {
                  // 逻辑删除
                  self.tableData.splice(index, 1)
                }
              })
            } else {
              self.$message({
                type: 'info',
                message: res.message,
                duration: 2000
              })
            }
          })
        })

      },
      //添加用户
      openForm() {
        this.isVisible = true;
        this.title = '添加用户'
        this.ruleForm = {}
      },
      //重置
      resetForm() {
        this.ruleForm = {}
      },
      // 真正的新增用户
      submitUser(formName) {
        const self = this
        addUser(this.ruleForm).then(res => {
          if (res.status) {
            this.$message({
              type: 'success',
              message: res.message,
              duration: 2000,
              onClose: function() {
                self.isVisible = false // 关闭编辑对话框
              }
            })
          } else {
            self.$message({
              type: 'info',
              message: res.message,
              duration: 2000
            })
          }
        })
      }

},
}
</script>


