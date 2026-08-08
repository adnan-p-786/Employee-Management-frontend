import { apiCLient } from "../Api"


export const getDepartments = ()=>{
    return apiCLient.get('/api/departments/get')
}

export const postDepartments =(data:any)=>{
    return apiCLient.post('/api/departments/create',data)
}

export const putDepartments = (data: any) => {
  const { _id, ...rest } = data;
  return apiCLient.put(`/api/departments/update/${_id}`, rest);
}


export const deleteDepartments = (id: string) => {
    return apiCLient.delete(`/api/departments/delete/${id}`)
}