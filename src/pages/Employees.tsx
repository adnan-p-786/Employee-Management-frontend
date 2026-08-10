import { useQuery } from '@tanstack/react-query';
import { Button, DatePicker, Divider, Form, Input, message, Modal, Select, Switch, Table, type TableColumnsType } from 'antd';
import { getEmployees } from '../Api/Employee/EmployeeApi';
import { useCreateEmployee, useDeleteEmployee, useUpdateEmployee } from '../Api/Employee/EmployeeHooks';
import { useState } from 'react';
import { getDepartments } from '../Api/Department/DepartmentApi';
import { CiEdit } from 'react-icons/ci';
import { MdDeleteOutline } from 'react-icons/md';

function Employees() {
  const columns: TableColumnsType<any> = [
    {
      title: 'Date of Joining',
      dataIndex: 'createdAt',
    },
    {
      title: 'Name',
      dataIndex: 'name',
    },
    {
      title: 'Email',
      dataIndex: 'email',
    },
    {
      title: 'Phone Number',
      dataIndex: 'phone_number',
    },
    {
      title: 'Job Title',
      dataIndex: 'job_title',
    },
    {
      title: 'Department',
      dataIndex: ['departmentId', 'department_name'],
    },
    {
      title: 'Status',
      dataIndex: 'status',
      render: (status: boolean) => (
        <span style={{ color: status === true ? 'green' : 'red', fontWeight: 500 }}>
          {status === true ? 'Registered' : 'Not Registered'}
        </span>
      )
    },
    {
      title: 'Action',
      render: (_, record: any) => (
        <div className="flex gap-2">
          <Button onClick={() => handleEdit(record)}>
            <CiEdit />
          </Button>
          <Button danger onClick={() => handleDelete(record._id)}>
            <MdDeleteOutline />
          </Button>
        </div>
      )
    }
  ];

  const { data, isLoading, refetch } = useQuery({
    queryKey: ["employees"],
    queryFn: getEmployees,
  });

  const { data: departmentdata, isLoading: departmentloading } = useQuery({
    queryKey: ["departments"],
    queryFn: getDepartments,
  })

  const [editingRecord, setEditingRecord] = useState<any | null>(null)



  const [addModal, setAddModal] = useState(false)
  const [editModal, setEditModal] = useState(false)



  const [form] = Form.useForm()
  const [editForm] = Form.useForm()


  const { mutate: Create } = useCreateEmployee()
  const { mutate: Update } = useUpdateEmployee()
  const { mutate: Delete } = useDeleteEmployee()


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

  const onUpdateFinish = (values: any) => {
    if (!editingRecord) return;

    const updateData = {
      ...values,
      _id: editingRecord._id
    };

    Update(updateData, {
      onSuccess: () => {
        message.success('Updated successfully');
        refetch();
        setEditModal(false);
        setEditingRecord(null);
        editForm.resetFields();
      },
      onError: () => {
        message.error('Failed to update');
      }
    });
  };

  const handleEdit = (record: any) => {
    setEditingRecord(record);
    setEditModal(true);

    editForm.setFieldsValue({
      name: record.name,
      email: record.email,
      phone_number: record.phone_number,
      address: record.address
    });
  };

  const handleCancelEdit = () => {
    setEditModal(false);
    setEditingRecord(null);
    editForm.resetFields();
  };

  const handleDelete = (_id: string) => {
    Delete(_id, {
      onSuccess: () => {
        message.success('Deleted successfully');
        refetch();
      },
      onError: () => {
        message.error('Failed to delete');
      }
    });
  };

  return (
    <div className="p-2 sm:p-4 w-full">
      <Divider>Employees Record</Divider>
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
        title="Add Employee"
        open={addModal}
        onCancel={() => setAddModal(false)}
        footer={null}
        width={800}
      >
        <Form layout='vertical' onFinish={onFinish} form={form}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            <Form.Item name={'name'} label="Name" rules={[{ required: true, message: "Please enter name" }]}>
              <Input placeholder='Name' />
            </Form.Item>

            <Form.Item name={'email'} label="Email" rules={[{ required: true, message: "Please enter email" }]}>
              <Input placeholder='Email' />
            </Form.Item>

            <Form.Item name={'phone_number'} label="Phone Number" rules={[{ required: true, message: "Please enter Phone Number" }]}>
              <Input placeholder='Phone Number' />
            </Form.Item>

            <Form.Item name={'job_title'} label="Job Title" rules={[{ required: true, message: "Please enter Job Title" }]}>
              <Input placeholder='Job Title' />
            </Form.Item>

            <Form.Item
              name="departmentId"
              label="Department"
              rules={[
                {
                  required: true,
                  message: "Please select a department",
                },
              ]}
            >
              <Select
                placeholder="Select department"
                loading={departmentloading}
                options={
                  departmentdata?.map(
                    (department: {
                      _id: string;
                      department_name: string;
                    }) => ({
                      value: department._id,
                      label: department.department_name,
                    })
                  ) || []
                }
              />
            </Form.Item>

            <Form.Item name={'status'} label="Status" valuePropName="checked">
              <Switch />
            </Form.Item>

            <Form.Item name={'date_of_joining'} label="Date of Joining" rules={[{ required: true, message: "Please enter Date of Joining" }]}>
              <DatePicker format="DD-MM-YYYY" className="w-full" />
            </Form.Item>

          </div>
          <Form.Item>
            <Button htmlType='submit' type="primary" className='w-full'>Create</Button>
          </Form.Item>
        </Form>
      </Modal>


      <Modal
        title="Edit Employee"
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

            <Form.Item name={'phone_number'} label="Phone Number" rules={[{ required: true, message: "Please enter Phone Number" }]}>
              <Input placeholder='Phone Number' />
            </Form.Item>

            <Form.Item name={'job_title'} label="Job Title" rules={[{ required: true, message: "Please enter Job Title" }]}>
              <Input placeholder='Job Title' />
            </Form.Item>

            <Form.Item
              name="departmentId"
              label="Department"
              rules={[
                {
                  required: true,
                  message: "Please select a department",
                },
              ]}
            >
              <Select
                placeholder="Select department"
                loading={departmentloading}
                options={
                  departmentdata?.map(
                    (department: {
                      _id: string;
                      department_name: string;
                    }) => ({
                      value: department._id,
                      label: department.department_name,
                    })
                  ) || []
                }
              />
            </Form.Item>

            <Form.Item name={'status'} label="Status" valuePropName="checked" initialValue={false}>
              <Switch />
            </Form.Item>

            <Form.Item name={'date_of_joining'} label="Date of Joining" rules={[{ required: true, message: "Please enter Date of Joining" }]}>
              <DatePicker format="DD-MM-YYYY" className="w-full" />
            </Form.Item>

          </div>
          <Form.Item>
            <Button htmlType='submit' type="primary" className='w-full'>Update</Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}

export default Employees