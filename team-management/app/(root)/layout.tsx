"use client";

import React, { useState } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { SidebarProvider } from "@/components/ui/sidebar";
import Navbar from "@/components/layout/navbar";

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
	return (
		<SidebarProvider>
			<div className="flex h-screen w-full">
				<Sidebar
					isCollapsed={isSidebarCollapsed}
					onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
				/>
				<div className="flex-1 p-8">{children}</div>
			</div>
		</SidebarProvider>
	);
}
