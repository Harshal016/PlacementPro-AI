import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

export default function UpgradeDialog({ open, onClose }) {

    const navigate = useNavigate();

    return (

        <Dialog open={open} onOpenChange={onClose}>

            <DialogContent>

                <DialogHeader>

                    <DialogTitle>

                        🚀 Upgrade to PlacementPro Pro

                    </DialogTitle>

                </DialogHeader>

                <p className="text-muted-foreground">

                    You've used all your free AI credits.

                    Upgrade to continue using Resume Analysis,
                    Mock Interviews and AI Feedback.

                </p>

                <div className="flex justify-end gap-3 mt-6">

                    <Button
                        variant="outline"
                        onClick={onClose}
                    >
                        Later
                    </Button>

                    <Button
                        onClick={() => navigate("/pricing")}
                    >
                        Upgrade Now
                    </Button>

                </div>

            </DialogContent>

        </Dialog>

    );

}