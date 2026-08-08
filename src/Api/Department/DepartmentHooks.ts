import { useMutation } from "@tanstack/react-query"
import { deleteDepartments, postDepartments, putDepartments } from "./DepartmentApi"


export const useCreateDepartment = () => {
    return useMutation({
        mutationFn: (data: any) => postDepartments(data)
    })
}

export const useUpdateDepartment = () => {
    return useMutation({
        mutationFn: (data: any) => putDepartments(data)
    })
}

export const useDeleteDepartment = () => {
    return useMutation({
        mutationFn: (data: any) => deleteDepartments(data)
    })
}
