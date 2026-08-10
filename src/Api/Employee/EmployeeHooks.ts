import { useMutation } from "@tanstack/react-query"
import { deleteEmployees, postEmployees, putEmployees } from "./EmployeeApi"


export const useCreateEmployee = () => {
    return useMutation({
        mutationFn: (data: any) => postEmployees(data)
    })
}

export const useUpdateEmployee = () => {
    return useMutation({
        mutationFn: (data: any) => putEmployees(data)
    })
}

export const useDeleteEmployee = () => {
    return useMutation({
        mutationFn: (data: any) => deleteEmployees(data)
    })
}
