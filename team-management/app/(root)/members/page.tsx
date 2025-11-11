"use client";

import { Button } from "@/components/ui/button";
import { useGetMembers } from "@/services/api/members";
import { Plus, Search } from "lucide-react";
import { MemberTable } from "@/components/members/memberTable";
import { AddMember } from "@/components/members/AddMember";

import { useState } from "react";
export default function MembersPage() {
	const [isAddBarOpen, setIsAddBarOpen] = useState(false);

	return (
		<>
			<div className="flex">
				<h1 className="text-2xl font-bold mb-4">Team</h1>
				<div className="flex items-center gap-4 ml-auto">
					<Button
						className="bg-[#5D9936]"
						onClick={() => setIsAddBarOpen(true)}>
						<Plus />
						Add Member
					</Button>
					<AddMember
						isOpen={isAddBarOpen}
						setIsOpen={() => setIsAddBarOpen(false)}
					/>

					<div className="flex items-center gap-2 border border-gray-300 rounded-sm px-3 py-1 w-full max-w-sm">
						<Search className="text-gray-300" />
						<input
							placeholder="Search members"
							className="outline-none"
						/>
					</div>
				</div>
			</div>
			<div className="flex items-center gap-2 mb-6 mt-6">
				<Button
					variant={"outline"}
					className="rounded-3xl">
					All
				</Button>

				<Button
					variant={"outline"}
					className="rounded-3xl">
					R&D
				</Button>

				<Button
					variant={"outline"}
					className="rounded-3xl">
					Research
				</Button>
				<Button
					variant={"outline"}
					className="rounded-3xl">
					SSD
				</Button>
			</div>

			<MemberTable />
		</>
	);
}
