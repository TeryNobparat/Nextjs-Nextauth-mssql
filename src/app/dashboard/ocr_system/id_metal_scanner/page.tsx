"use client";

import { SiteHeader } from "@/components/side-bar/site-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FormItem } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Label } from "@radix-ui/react-label";
import { useEffect, useRef, useState } from "react";

interface IdMetalScannerProps {
    press: string
    metal_id: string
}

interface IdMetalScannerHistoryProps {
    press: string
    spec: string
    actual: string
    status: boolean
}

const mockData: IdMetalScannerProps[] = [
    { press: "J06R", metal_id: "Y101023" },
    { press: "PressB", metal_id: "M67890" },
    { press: "PressC", metal_id: "M54321" },
]

const mockHistory: IdMetalScannerHistoryProps[] = [
    { press: "PressA", spec: "M12345", actual: "M12345", status: true },
    { press: "PressB", spec: "M67890", actual: "M67890", status: true },
    { press: "PressC", spec: "M54321", actual: "M54321", status: true },
    { press: "PressD", spec: "M11111", actual: "M11111", status: true },
    { press: "PressE", spec: "M22222", actual: "M22222", status: true },
    { press: "PressF", spec: "M33333", actual: "M33333", status: true },
    { press: "PressG", spec: "M44444", actual: "M44444", status: true },
    { press: "PressH", spec: "M55555", actual: "M55555", status: true },
    { press: "PressI", spec: "M66666", actual: "M66666", status: true },
    { press: "PressJ", spec: "M77777", actual: "M77777", status: true },
]

export default function IdMetalScanner() {
    const [press, setPress] = useState("")
    const [metalId, setMetalId] = useState("")
    const [matchedPress, setMatchedPress] = useState<IdMetalScannerProps | null>(null)
    const [result, setResult] = useState("")
    const [history, setHistory] = useState<IdMetalScannerHistoryProps[]>(mockHistory)

    const metalInputRef = useRef<HTMLInputElement>(null)
    const pressInputRef = useRef<HTMLInputElement>(null)

    useEffect(() => {
        if (!matchedPress) {
            pressInputRef.current?.focus()
        }
    }, [matchedPress])

    useEffect(() => {
        if (matchedPress) {
            metalInputRef.current?.focus()
        }
    }, [matchedPress])

    useEffect(() => {
        setResult("")
    }, [press, metalId])

    const handlePressSubmit = () => {
        const found = mockData.find((item) => item.press === press.trim())
        if (found) {
            setMatchedPress(found)
        } else {
            alert("Press not found")
            setMatchedPress(null)
        }
    }

    const handleMetalCheck = () => {
        if (!matchedPress) return
        const actual = metalId.trim()
        const expected = matchedPress.metal_id
        const isMatch = actual === expected

        setResult(isMatch ? "✅ OK" : "❌ Incorrect Metal ID")
        setHistory((prev) => [
            {
                press: matchedPress.press,
                spec: expected,
                actual,
                status: isMatch,
            },
            ...prev,
        ])

        if (isMatch) {
            setTimeout(() => {
                setResult("")
                setPress("")
                setMetalId("")
                setMatchedPress(null)
            }, 3000)
        } else {
            setMetalId("")
        }
    }

    const filteredHistory = press.trim()
        ? history.filter((item) => item.press === press.trim())
        : history

    return (
        <div className="flex flex-1 flex-col">
            <SiteHeader topic="ID Metal Scanner" />
            <div className="@container/main flex flex-1 flex-col gap-2">
                <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
                    <div className="grid grid-cols-1 gap-4 px-4 lg:px-6">
                        <Card className="@container/card">
                            <CardHeader className="flex items-center justify-between">
                                <CardTitle className="text-xl">ID Metal Scanner</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <FormItem className="mb-4">
                                    <Label htmlFor="press">Press</Label>
                                    <Input
                                        id="press"
                                        ref={pressInputRef}
                                        placeholder="Enter Press"
                                        autoFocus
                                        value={press}
                                        onChange={(e) => setPress(e.target.value)}
                                        onKeyDown={(e) => {
                                            if (!["Enter", "Backspace", "Tab"].includes(e.key)) {
                                                e.preventDefault()
                                            }
                                            if (e.key === "Enter") handlePressSubmit()
                                        }}
                                    />
                                </FormItem>

                                {matchedPress && (
                                    <>
                                        <div className="text-sm mb-2 text-muted-foreground">
                                            Matched Press: <b>{matchedPress.press}</b>
                                        </div>
                                        <FormItem className="mb-4">
                                            <Label htmlFor="metal_id">Metal ID</Label>
                                            <Input
                                                id="metal_id"
                                                ref={metalInputRef}
                                                placeholder="Scan or enter metal ID"
                                                value={metalId}
                                                onChange={(e) => setMetalId(e.target.value)}
                                                onKeyDown={(e) => {
                                                    if (!["Enter", "Backspace", "Tab"].includes(e.key)) {
                                                        e.preventDefault()
                                                    }
                                                    if (e.key === "Enter") handleMetalCheck()
                                                }}
                                            />
                                        </FormItem>
                                        {result && <div className="text-base font-semibold">{result}</div>}
                                    </>
                                )}
                            </CardContent>
                        </Card>

                        <Card className="@container/card">
                            <CardHeader>
                                <CardTitle className="text-xl">History</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Press</TableHead>
                                            <TableHead>Spec</TableHead>
                                            <TableHead>Actual</TableHead>
                                            <TableHead>Status</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {filteredHistory.map((item, index) => (
                                            <TableRow key={index}>
                                                <TableCell>{item.press}</TableCell>
                                                <TableCell>{item.spec}</TableCell>
                                                <TableCell>{item.actual}</TableCell>
                                                <TableCell>{item.status ? "✅ OK" : "❌ Incorrect Metal ID"}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    )
}
