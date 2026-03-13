
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, CreditCard, Trash2 } from "lucide-react";
import { PaymentMethod } from "@/types";
import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { useAuth } from "@/context/AuthContext";

interface PaymentMethodsProps {
    methods: PaymentMethod[];
}

const PaymentMethods = ({ methods: initialMethods }: PaymentMethodsProps) => {
    const { updateUser } = useAuth();
    const [methods, setMethods] = useState<PaymentMethod[]>(initialMethods);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [newMethod, setNewMethod] = useState<Partial<PaymentMethod>>({
        type: 'paypal',
        details: '',
        isDefault: false
    });

    const handleAddMethod = () => {
        if (!newMethod.details) {
            toast.error("Please enter payment details");
            return;
        }

        const method: PaymentMethod = {
            id: `pm${Date.now()}`,
            type: newMethod.type as 'paypal' | 'bank_transfer' | 'crypto',
            details: newMethod.details,
            isDefault: methods.length === 0 // Make default if it's the first one
        };

        const newMethodsList = [...methods, method];
        setMethods(newMethodsList);
        updateUser({ paymentMethods: newMethodsList });

        setIsDialogOpen(false);
        setNewMethod({ type: 'paypal', details: '', isDefault: false });
        toast.success("Payment method added successfully");
    };

    const handleDelete = (id: string) => {
        const newMethodsList = methods.filter(m => m.id !== id);
        setMethods(newMethodsList);
        updateUser({ paymentMethods: newMethodsList });
        toast.success("Payment method removed");
    };

    const getIcon = (type: string) => {
        switch (type) {
            case 'paypal': return "🅿️";
            case 'crypto': return "₿";
            default: return "🏦";
        }
    };

    return (
        <Card className="hover-lift hover:shadow-glow hover:border-primary/40 transition-all duration-300">
            <CardHeader>
                <div className="flex items-center justify-between">
                    <div>
                        <CardTitle>Payment Methods</CardTitle>
                        <CardDescription>Manage your withdrawal destinations</CardDescription>
                    </div>
                    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                        <DialogTrigger asChild>
                            <Button size="sm" variant="outline" className="gap-2">
                                <Plus className="h-4 w-4" /> Add New
                            </Button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>Add Payment Method</DialogTitle>
                                <DialogDescription>
                                    Add a new way to receive your earnings.
                                </DialogDescription>
                            </DialogHeader>
                            <div className="grid gap-4 py-4">
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="type" className="text-right">Type</Label>
                                    <Select
                                        value={newMethod.type}
                                        onValueChange={(val) => setNewMethod({ ...newMethod, type: val as any })}
                                    >
                                        <SelectTrigger className="col-span-3">
                                            <SelectValue placeholder="Select type" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="paypal">PayPal</SelectItem>
                                            <SelectItem value="bank_transfer">Bank Transfer</SelectItem>
                                            <SelectItem value="crypto">Crypto Wallet</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="details" className="text-right">Details</Label>
                                    <Input
                                        id="details"
                                        value={newMethod.details}
                                        onChange={(e) => setNewMethod({ ...newMethod, details: e.target.value })}
                                        className="col-span-3"
                                        placeholder="Email / Account / Address"
                                    />
                                </div>
                            </div>
                            <DialogFooter>
                                <Button onClick={handleAddMethod}>Add Method</Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                </div>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {methods.map((method) => (
                        <div key={method.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors">
                            <div className="flex items-center gap-3">
                                <div className="text-2xl">{getIcon(method.type)}</div>
                                <div>
                                    <div className="font-medium capitalize flex items-center gap-2">
                                        {method.type.replace('_', ' ')}
                                        {method.isDefault && <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">Default</span>}
                                    </div>
                                    <div className="text-sm text-muted-foreground">{method.details}</div>
                                </div>
                            </div>
                            <Button variant="ghost" size="icon" onClick={() => handleDelete(method.id)}>
                                <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                        </div>
                    ))}
                    {methods.length === 0 && (
                        <div className="text-center py-6 text-muted-foreground">
                            No payment methods added yet.
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>
    );
};

export default PaymentMethods;
