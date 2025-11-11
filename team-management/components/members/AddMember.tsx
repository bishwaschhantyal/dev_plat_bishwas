"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAddMember } from "@/services/api/members";
import { Member } from "@/services/api/members";

type Props = {
	isOpen: boolean;
	setIsOpen: (open: boolean) => void;
};

export function AddMember({ isOpen, setIsOpen }: Props) {
	const { mutate: addMember, isPending, error, isError } = useAddMember();

	const [formData, setFormData] = useState<Member>({
		username: "",
		email: "",
		photo: "",
		department: "",
		role: "Member",
	});

	const handleChange = (
		e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
	) => {
		const { name, value } = e.target;
		setFormData((prev) => ({ ...prev, [name]: value }));
	};

	const handleDepartmentSelect = (dept: string) => {
		setFormData((prev) => ({ ...prev, department: dept }));
	};

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		addMember(formData, {
			onSuccess: () => {
				setIsOpen(false);
				setFormData({
					username: "",
					email: "",
					photo: "",
					department: "",
					role: "Member",
				});
			},
		});
	};

	return (
		<Dialog
			open={isOpen}
			onOpenChange={setIsOpen}>
			<form onSubmit={handleSubmit}>
				<DialogContent className="sm:max-w-[425px]">
					<DialogHeader>
						<DialogTitle>Add New Member</DialogTitle>
						<DialogDescription>
							Fill out the form to add a new team member.
						</DialogDescription>
					</DialogHeader>

					{isError && <div className="text-red-500">{error?.message}</div>}

					<div className="grid gap-4 py-2">
						<div className="grid gap-2">
							<Label htmlFor="username">Username</Label>
							<Input
								id="username"
								name="username"
								value={formData.username}
								onChange={handleChange}
								required
							/>
						</div>

						<div className="grid gap-2">
							<Label htmlFor="email">Email</Label>
							<Input
								id="email"
								name="email"
								type="email"
								value={formData.email}
								onChange={handleChange}
								required
							/>
						</div>

						<div className="grid gap-2">
							<Label htmlFor="image">Picture URL</Label>
							<Input
								id="image"
								name="photo"
								value={formData.photo}
								onChange={handleChange}
							/>
						</div>

						<div>
							<Label>Department</Label>
							<div className="flex flex-wrap gap-2 mt-3">
								{["All", "R&D", "Research", "SSD"].map((dept) => (
									<Button
										key={dept}
										type="button"
										variant={
											formData.department === dept ? "default" : "outline"
										}
										className="rounded-3xl"
										onClick={() => handleDepartmentSelect(dept)}>
										{dept}
									</Button>
								))}
							</div>
						</div>

						<div className="grid gap-2">
							<Label htmlFor="role">Role</Label>
							<select
								id="role"
								name="role"
								value={formData.role}
								onChange={handleChange}
								className="w-full border px-3 py-2 rounded-md outline-none">
								<option value="Admin">Admin</option>
								<option value="Member">Member</option>
								<option value="Employee">Employee</option>
							</select>
						</div>
					</div>

					<DialogFooter>
						<Button
							type="submit"
							disabled={isPending}>
							{isPending ? "Adding..." : "Add Member"}
						</Button>
					</DialogFooter>
				</DialogContent>
			</form>
		</Dialog>
	);
}
