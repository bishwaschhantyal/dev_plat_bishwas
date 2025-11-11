"use client";

import {
	LayoutDashboard,
	Users2,
	User,
	ClipboardList,
	Leaf,
	FileText,
	LineChart,
	LogOut,
	Home,
	Search,
	Users,
} from "lucide-react";
import {
	Sidebar as SidebarComponent,
	SidebarContent,
	SidebarFooter,
	SidebarHeader,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
	SidebarTrigger,
} from "@/components/ui/sidebar";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

interface SidebarProps {
	isCollapsed: boolean;
	onToggleCollapse: () => void;
}

export function Sidebar({ isCollapsed, onToggleCollapse }: SidebarProps) {
	const pathname = usePathname();

	const menuItems = [
		{ id: "homeid", label: "Home", icon: Home, href: "/" },
		{ id: "searchid", label: "Search", icon: Search, href: "/" },
		{ id: "citizens", label: "Members", icon: Users, href: "/members" },
	];

	return (
		<SidebarComponent
			collapsible="icon"
			className="border-r">
			<SidebarHeader className="border-b">
				<div className="flex items-center justify-center">
					<div className="flex flex-col flex-1 overflow-hidden">
						{!isCollapsed && (
							<div className="w-fit space-y-2">
								<div className="flex items-center justify-center size-12 bg-primary rounded-full">
									{/* <Image
										src={"/logo/logo.png"}
										alt="logo"
										width={25}
										height={25}
									/> */}
								</div>
								{/* <p className="text-xs text-center text-muted-foreground">
									Admin
								</p> */}
							</div>
						)}
					</div>
					{/* <SidebarTrigger
						onClick={onToggleCollapse}
						size={"lg"}
					/> */}
				</div>
			</SidebarHeader>

			<SidebarContent className="my-5 mx-2">
				<SidebarMenu>
					{menuItems.map((item) => {
						const Icon = item.icon;
						const isActive =
							pathname === item.href || pathname.startsWith(item.href + "/");

						return (
							<SidebarMenuItem key={item.id}>
								<SidebarMenuButton
									asChild
									className={`p-5 mt-1 ${
										isActive
											? "bg-primary-600 text-primary-50 dark:bg-primary-500 dark:text-primary-50 hover:bg-primary-700"
											: "text-muted-foreground hover:bg-primary-500 hover:text-primary-50 dark:hover:bg-primary-600"
									} `}>
									<Link
										href={item.href}
										className="flex items-center gap-3">
										<Icon
											size={20}
											style={{ height: 22, width: 22 }}
										/>
										<span
											className={`text-mg ${
												isCollapsed ? "sr-only" : "inline"
											}`}>
											{item.label}
										</span>
									</Link>
								</SidebarMenuButton>
							</SidebarMenuItem>
						);
					})}
				</SidebarMenu>
			</SidebarContent>
		</SidebarComponent>
	);
}
