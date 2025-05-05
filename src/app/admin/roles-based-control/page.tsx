import { RoleBaseComtrol } from "@/components/admin/rbac-form";
import { SiteHeader } from "@/components/side-bar/site-header";

export default function RbacControl() {
    return (
        <div>
            <SiteHeader topic="Roles Base Access Control" />
            <div className="flex flex-1 flex-col">
                <div className="@container/main flex flex-1 flex-col gap-2">
                    <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
                        <RoleBaseComtrol />
                    </div>
                </div>
            </div>
        </div>
    )
}