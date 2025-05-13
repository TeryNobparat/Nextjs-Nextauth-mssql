
import PermissionManagementComponent from "@/components/admin/permissiom-management"

export default function PermissionPage() {
    return (
        <div>
            <div className="flex flex-1 flex-col">
                <div className="@container/main flex flex-1 flex-col gap-2">
                    <PermissionManagementComponent />
                </div>
            </div>
        </div>
    )
}