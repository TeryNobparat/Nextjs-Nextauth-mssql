// File: components/users/RolesManagerSheet.tsx
"use client"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"
import { PageItem, PageService } from "@/services/page_service"
import { IconSettings } from "@tabler/icons-react"
import { useState } from "react"

interface PagesManagerSheetProps {
    pageId: string
    pageTitle: string
    pagedetail: PageItem
    onSuccess?: () => void
}

export function PagesManagerSheet({
    pageId,
    pageTitle,
    pagedetail,
    onSuccess,
}: PagesManagerSheetProps) {
    const [open, setOpen] = useState(false)
    const [loading, setLoading] = useState(false)
    const [form, setForm] = useState<PageItem>(pagedetail)

    const handleChange = (field: keyof PageItem, value: any) => {
        setForm({ ...form, [field]: value })
    }

    const handleRemovePage = async () => {
        const isConfirmed = confirm("Are you sure you want to remove it?");
        if (isConfirmed) {
            await PageService.delete(pageId);
            // แนะนำให้ refresh หรือแจ้งผู้ใช้หลังลบเสร็จ
            alert("Page has been removed.");
        }

    }


    const handleSubmit = async () => {
        setLoading(true)
        try {
            // TODO: Send PUT/PATCH request to update PageItem
            // await api.updatePage(pageId, form)
            if (onSuccess) onSuccess()
            setOpen(false)
        } catch (error) {
            console.error("Error updating page:", error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
                <Button size="sm" variant="outline">
                    <IconSettings className="mr-2 size-4" /> Edit Page
                </Button>
            </SheetTrigger>
            <SheetContent className="w-[500px]">
                <SheetHeader>
                    <SheetTitle className="text-xl font-semibold">Edit Page: {pageTitle}</SheetTitle>
                </SheetHeader>

                <div className="flex flex-col gap-6 mt-6">
                    <ScrollArea className="h-[60vh] px-1 space-y-6">

                        {/* Section: General Info */}
                        <div className="grid gap-4">
                            <h4 className="text-sm font-semibold text-muted-foreground">General Information</h4>

                            <div className="grid gap-2">
                                <Label htmlFor="title">Title</Label>
                                <Input
                                    id="title"
                                    value={form.title}
                                    placeholder="Page Title"
                                    onChange={(e) => handleChange("title", e.target.value)}
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="path">Path</Label>
                                <Input
                                    id="path"
                                    value={form.path}
                                    placeholder="/example"
                                    onChange={(e) => handleChange("path", e.target.value)}
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="icon">Icon</Label>
                                <Input
                                    id="icon"
                                    value={form.icon || ""}
                                    placeholder="e.g. home, settings"
                                    onChange={(e) => handleChange("icon", e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Section: Structure */}
                        <div className="grid gap-4">
                            <h4 className="text-sm font-semibold text-muted-foreground">Structure</h4>

                            <div className="grid gap-2">
                                <Label htmlFor="parent_id">Parent ID</Label>
                                <Input
                                    id="parent_id"
                                    value={form.parent_id || ""}
                                    placeholder="Optional parent page ID"
                                    onChange={(e) => handleChange("parent_id", e.target.value || null)}
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="order_index">Order Index</Label>
                                <Input
                                    id="order_index"
                                    type="number"
                                    value={form.order_index ?? ""}
                                    placeholder="Display order"
                                    onChange={(e) => handleChange("order_index", parseInt(e.target.value) || undefined)}
                                />
                            </div>
                        </div>

                        {/* Section: Status */}
                        <div className="grid gap-2">
                            <h4 className="text-sm font-semibold text-muted-foreground">Status</h4>
                            <div className="flex items-center space-x-2">
                                <Checkbox
                                    id="is_active"
                                    checked={form.is_active ?? true}
                                    onCheckedChange={(checked) => handleChange("is_active", checked === true)}
                                />
                                <Label htmlFor="is_active">Is Active</Label>
                            </div>
                        </div>
                    </ScrollArea>

                    {/* Actions */}
                    <div className="flex justify-end gap-2 border-t pt-4">
                        <Button onClick={handleRemovePage} variant="destructive" disabled={loading}>
                            Delete Page
                        </Button>
                        <Button onClick={handleSubmit} disabled={loading}>
                            {loading ? "Saving..." : "Save Changes"}
                        </Button>
                    </div>
                </div>
            </SheetContent>
        </Sheet>

    )
}