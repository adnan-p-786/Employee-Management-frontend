import { useQuery } from "@tanstack/react-query";
import { Button, Divider, Form, Modal, message, Table, type TableColumnsType, Input, Switch, DatePicker } from "antd";
import { MdDeleteOutline } from "react-icons/md";
import { getDepartments } from "../Api/Department/DepartmentApi";
import { useState } from "react";
import { useCreateDepartment } from "../Api/Department/DepartmentHooks";




function Department() {
  const columns: TableColumnsType<any> = [
    {
      title: 'Date of Joining',
      dataIndex: 'createdAt',
    },
    {
      title: 'Department Name',
      dataIndex: 'department_name',
    },
    {
      title: 'Department Code',
      dataIndex: 'code',
    },
    {
      title: 'Description',
      dataIndex: 'description',
    },
    {
      title: 'Status',
      dataIndex: 'status',
      render: (status: boolean) => (
        <span style={{ color: status ? 'green' : 'red', fontWeight: 500 }}>
          {status ? 'Registered' : 'Not Registered'}
        </span>
      )
    },
    // {
    //   title: 'Action',
    //   render: (_, record: any) => (
    //     <div className="flex gap-2">
    //       <Button onClick={() => handleEdit(record)}>
    //         <CiEdit />
    //       </Button>
    //       <Button danger onClick={() => handleDelete(record._id)}>
    //         <MdDeleteOutline />
    //       </Button>
    //     </div>
    //   )
    // }
  ];


  const { data, isLoading, refetch } = useQuery({
    queryKey: ["departments"],
    queryFn: getDepartments,
  });


  const [addModal, setAddModal] = useState(false)
  // const [editModal, setEditModal] = useState(false)


  const { mutate: Create } = useCreateDepartment()
  // const { mutate: Update } = useUpdateDepartment()
  // const { mutate: Delete } = useDeleteDepartment()


  const [form] = Form.useForm()


  const onFinish = (value: any) => {
    Create(value, {
      onSuccess() {
        message.success("Added successfully")
        refetch()
        setAddModal(false)
        form.resetFields()
      },
      onError() {
        message.error("Failed to add")
      }
    })
  }


  return (
    <div className="p-2 sm:p-4 w-full">
      <Divider>Department Record</Divider>
      <div className="flex flex-col sm:flex-row justify-end gap-3 mx-3 my-4">

        <Button type='primary' className="w-full sm:w-auto" onClick={() => setAddModal(true)}>Add</Button>

      </div>

      <Table
        columns={columns}
        style={{ height: '350px', overflowY: 'auto' }}
        pagination={false}
        dataSource={data || []}
        loading={isLoading}
        size="middle"
        rowKey="_id"
      />

      <Modal
        title="Add Department"
        open={addModal}
        onCancel={() => setAddModal(false)}
        footer={null}
        width={800}
      >
        <Form layout='vertical' onFinish={onFinish} form={form}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            <Form.Item name={'date_of_joining'} label="Date of Joining" rules={[{ required: true, message: "Please enter Date of Joining" }]}>
              <DatePicker format="DD-MM-YYYY" className="w-full" />
            </Form.Item>


            <Form.Item name={'department_name'} label="Department Name" rules={[{ required: true, message: "Please enter department name" }]}>
              <Input placeholder='Department Name' />
            </Form.Item>

            <Form.Item name={'description'} label="Description" rules={[{ required: true, message: "Please enter description" }]}>
              <Input placeholder='Description' />
            </Form.Item>

            <Form.Item name={'code'} label="Department Code" rules={[{ required: true, message: "Please enter Department Code" }]}>
              <Input placeholder='Department Code' />
            </Form.Item>

            <Form.Item name={'status'} label="Status" valuePropName="checked">
              <Switch />
            </Form.Item>

          </div>
          <Form.Item>
            <Button htmlType='submit' type="primary" className='w-full'>Create</Button>
          </Form.Item>
        </Form>
      </Modal>


      {/* <Modal
        title="Edit Accountant"
        open={editModal}
        onCancel={handleCancelEdit}
        footer={null}
        width={800}
      >
        <Form layout='vertical' onFinish={onUpdateFinish} form={editForm}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            <Form.Item name={'name'} label="Name" rules={[{ required: true, message: "Please enter name" }]}>
              <Input placeholder='Name' />
            </Form.Item>

            <Form.Item name={'email'} label="Email" rules={[{ required: true, message: "Please enter email" }]}>
              <Input placeholder='Email' />
            </Form.Item>

            <Form.Item name={'password'} label="Password" rules={[{ required: true, message: "Please enter password" }]}>
              <Input placeholder='Password' />
            </Form.Item>

            <Form.Item name={'employee_code'} label="Employee Code" rules={[{ required: true, message: "Please enter Employee Code" }]}>
              <Input placeholder='Employee Code' />
            </Form.Item>

            <Form.Item name={'phone_number'} label="Phone Number" rules={[{ required: true, message: "Please enter Phone Number" }]}>
              <Input placeholder='Phone Number' />
            </Form.Item>

            <Form.Item name={'status'} label="Status" valuePropName="checked">
              <Switch />
            </Form.Item>

            <Form.Item name={'date_of_joining'} label="Date of Joining" rules={[{ required: true, message: "Please enter Date of Joining" }]}>
              <DatePicker format="DD-MM-YYYY" className="w-full" />
            </Form.Item>

            <Form.Item name={'address'} label="Address" rules={[{ required: true, message: "Please enter address" }]}>
              <Input placeholder='Address' />
            </Form.Item>

          </div>
          <Form.Item>
            <Button htmlType='submit' type="primary" className='w-full'>Update</Button>
          </Form.Item>
        </Form>
      </Modal> */}
    </div>
  )
}

export default Department