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
import { useAuth } from "@/context/AuthProvider";
import { IdMetal, IdMetalService, IdMetalStatusUpdate } from "@/services/curing/idmetal_service";
import { Label } from "@radix-ui/react-label";
import { useEffect, useRef, useState } from "react";

interface IdMetalScannerHistoryProps {
    press: string;
    spec: string;
    actual: string;
    status: boolean;
}

export default function IdMetalScanner() {
    const [press, setPress] = useState("");
    const [metalId, setMetalId] = useState("");
    const [matchedPress, setMatchedPress] = useState<IdMetal | null>(null);
    const [result, setResult] = useState("");
    const [history, setHistory] = useState<IdMetalScannerHistoryProps[]>([]);
    const { user } = useAuth();

    const metalInputRef = useRef<HTMLInputElement>(null);
    const pressInputRef = useRef<HTMLInputElement>(null);


    useEffect(() => {
        if (matchedPress) {
            metalInputRef.current?.focus();
        }
    }, [matchedPress]);

    useEffect(() => {
        setResult("");
    }, [press, metalId]);

    const handlePressSubmit = async () => {
        try {
            const res = await IdMetalService.getIdmetal(press.trim());
            if (res) {
                setMatchedPress(res);
            } else {
                alert("❌ Press not found");
                setMatchedPress(null);
            }
        } catch (error) {
            console.error("Error fetching press data:", error);
            alert("❌ Error fetching press data");
        }
    };

    const handleMetalCheck = async () => {
        if (!matchedPress) return;
        const actual = metalId.trim();
        const expected = matchedPress.ID_Metal;
        const isMatch = actual === expected;

        setResult(isMatch ? "✅ OK" : "❌ Incorrect Metal ID");
        setHistory((prev) => [
            {
                press: matchedPress.PressNo,
                spec: expected,
                actual,
                status: isMatch,
            },
            ...prev,
        ]);

        if (isMatch) {
            const data: IdMetalStatusUpdate = {
                TyreSize: matchedPress.Size,
                IDMetal: actual,
                Flg: "1",
                UserScan: user?.username ?? "ERRORS",
            };

            try {
                await IdMetalService.updateStatusIdmetal(press, data);
                alert("✅ OK");
                setMatchedPress(null);
                setPress("");
                setMetalId("");
            } catch (error) {
                console.error("Error updating metal status:", error);
                alert("❌ Failed to update metal status");
            }
        } else {
            setMetalId("");
            alert("❌ Incorrect Metal ID");
        }
    };

    const filteredHistory = press.trim()
        ? history.filter((item) => item.press === press.trim())
        : history;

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
                                                e.preventDefault();
                                            }
                                            if (e.key === "Enter") handlePressSubmit();
                                        }}
                                    />
                                </FormItem>

                                {matchedPress && (
                                    <>
                                        <div className="text-sm mb-2 text-muted-foreground">
                                            Matched Press: <b>{matchedPress.PressNo}</b> ID Metal : <b>{matchedPress.ID_Metal}</b>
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
                                                        e.preventDefault();
                                                    }
                                                    if (e.key === "Enter") handleMetalCheck();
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
                                                <TableCell>
                                                    {item.status ? "✅ OK" : "❌ Incorrect Metal ID"}
                                                </TableCell>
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
    );
}