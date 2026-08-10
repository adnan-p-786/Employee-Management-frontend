import { apiCLient } from "../Api"


export const getEmployees = async () => {
  const response = await apiCLient.get("/api/employees/get");

  console.log("API Response:", response.data);

  return response.data;
};

export const postEmployees =(data:any)=>{
    return apiCLient.post('/api/employees/create',data)
}

export const putEmployees = (data: any) => {
  const { _id, ...rest } = data;
  return apiCLient.put(`/api/employees/update/${_id}`, rest);
}


export const deleteEmployees = (id: string) => {
    return apiCLient.delete(`/api/employees/delete/${id}`)
}