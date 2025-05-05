import { ColumnDef } from "@tanstack/react-table"

export interface TableListProps<TData> {
    data: TData[]
    columns: ColumnDef<TData, any>[]
}