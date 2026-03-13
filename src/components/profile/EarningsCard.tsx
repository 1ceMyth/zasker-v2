
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DollarSign, Wallet } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

import { PaymentMethod } from "@/types";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface EarningsCardProps {
    totalEarnings: number;
    paymentMethods?: PaymentMethod[];
}

const EarningsCard = ({ totalEarnings, paymentMethods = [] }: EarningsCardProps) => {
    const [withdrawAmount, setWithdrawAmount] = useState("");
    const [selectedMethod, setSelectedMethod] = useState("");
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const handleWithdraw = () => {
        const amount = Number(withdrawAmount);
        if (!amount || amount <= 0) {
            toast.error("Please enter a valid amount");
            return;
        }
        if (amount > totalEarnings) {
            toast.error("Insufficient funds");
            return;
        }
        if (!selectedMethod) {
            toast.error("Please select a payment method");
            return;
        }

        // Simulate API call
        setTimeout(() => {
            toast.success(`Withdrawal request for $${amount} submitted successfully`);
            setIsDialogOpen(false);
            setWithdrawAmount("");
            setSelectedMethod("");
        }, 1000);
    };

    return (
        <Card className="hover-lift hover:shadow-glow hover:border-primary/40 transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Earnings</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">${totalEarnings.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground">
                    +20.1% from last month
                </p>
                <div className="mt-4">
                    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                        <DialogTrigger asChild>
                            <Button className="w-full gap-2">
                                <Wallet className="h-4 w-4" /> Withdraw Funds
                            </Button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>Withdraw Funds</DialogTitle>
                                <DialogDescription>
                                    Enter the amount you wish to withdraw to your default payment method.
                                </DialogDescription>
                            </DialogHeader>
                            <div className="grid gap-4 py-4">
                                {paymentMethods.length === 0 ? (
                                    <div className="text-center py-4 text-muted-foreground">
                                        Please add a payment method below before withdrawing.
                                    </div>
                                ) : (
                                    <>
                                        <div className="grid grid-cols-4 items-center gap-4">
                                            <Label htmlFor="amount" className="text-right">
                                                Amount
                                            </Label>
                                            <Input
                                                id="amount"
                                                type="number"
                                                value={withdrawAmount}
                                                onChange={(e) => setWithdrawAmount(e.target.value)}
                                                className="col-span-3"
                                                placeholder="0.00"
                                            />
                                        </div>
                                        <div className="grid grid-cols-4 items-center gap-4">
                                            <Label htmlFor="method" className="text-right">
                                                Method
                                            </Label>
                                            <Select value={selectedMethod} onValueChange={setSelectedMethod}>
                                                <SelectTrigger className="col-span-3">
                                                    <SelectValue placeholder="Select payment method" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {paymentMethods.map(pm => (
                                                        <SelectItem key={pm.id} value={pm.id}>
                                                            {pm.type.replace('_', ' ')} - {pm.details}
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    </>
                                )}
                            </div>
                            <DialogFooter>
                                <Button type="submit" disabled={paymentMethods.length === 0} onClick={handleWithdraw}>Submit Request</Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                </div>
            </CardContent>
        </Card>
    );
};

export default EarningsCard;
