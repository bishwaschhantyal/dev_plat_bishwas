import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";

import { Pen, Trash } from "lucide-react";
import { useGetMembers } from "@/services/api/members";
import { Member } from "@/services/api/members";

export function MemberTable() {
	const { data: members, isLoading, isError } = useGetMembers();
	return (
		<Table>
			{/* <TableCaption>A list of your recent invoices.</TableCaption> */}
			<TableHeader>
				<TableRow>
					<TableHead className="w-1/2">Name</TableHead>
					<TableHead>Department</TableHead>
					<TableHead>Role</TableHead>
					<TableHead className="">Edit</TableHead>
				</TableRow>
			</TableHeader>
			<TableBody>
				{/* {members?.map((member: Member) => (
					<TableRow key={member.username}>
						<TableCell className="font-medium">{member.username}</TableCell>
						<TableCell>{member.department}</TableCell>
						<TableCell>{member.role}</TableCell>
						<TableCell className="flex gap-4">
							<Pen size={15} />
							<Trash size={15} />
						</TableCell>
					</TableRow>
				))} */}

				<TableRow>
					<TableCell className="font-medium">INV001</TableCell>
					<TableCell>Paid</TableCell>
					<TableCell>Credit Card</TableCell>
					<TableCell className="flex gap-4">
						<Pen size={15} />
						<Trash size={15} />
					</TableCell>
				</TableRow>
			</TableBody>
		</Table>
	);
}
