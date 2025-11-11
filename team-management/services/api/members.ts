import { useMutation, useQuery } from "@tanstack/react-query";
import axiosInstance from "../axiosInstance";
import handleAxiosError from "./handleError";

export type Member = {
	username: string;
	email: string;
	photo: string;
	department: string;
	role: string;
};

export const useGetMembers = () => {
	return useQuery({
		queryKey: ["members"],
		queryFn: async () => {
			try {
				const response = await axiosInstance.get("/members");
				console.log(response);

				return response.data;
			} catch (error) {
				handleAxiosError(error);
			}
		},
	});
};

export const useAddMember = () => {
	return useMutation({
		mutationKey: ["addMember"],
		mutationFn: async (newMemberData: Member) => {
			try {
				const response = await axiosInstance.post("/members", newMemberData);
				return response.data;
			} catch (error) {
				handleAxiosError(error);
			}
		},
	});
};

export const useDeleteMember = () => {
	return useMutation({
		mutationKey: ["deleteMember"],
		mutationFn: async (memberId: string) => {
			try {
				const response = await axiosInstance.delete(`/members/${memberId}`);
				return response.data;
			} catch (error) {
				handleAxiosError(error);
			}
		},
	});
};

export const useUpdateMember = () => {
	return useMutation({
		mutationKey: ["updateMember"],
		mutationFn: async (updatedMemberData: Member & { id: string }) => {
			try {
				const response = await axiosInstance.put(
					`/members/${updatedMemberData.id}`,
					updatedMemberData
				);
				return response.data;
			} catch (error) {
				handleAxiosError(error);
			}
		},
	});
};

export const useGetMemberById = (memberId: string) => {
	return useQuery({
		queryKey: ["member", memberId],

		queryFn: async () => {
			try {
				const response = await axiosInstance.get(`/members/${memberId}`);
				return response.data;
			} catch (error) {
				handleAxiosError(error);
			}
		},
	});
};
