import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export default function LoginPromptDialog({ action, open, onOpenChange }) {
  const location = useLocation();
  const state = { from: location.pathname + location.search };
  const close = () => onOpenChange(false);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Masuk untuk {action}</DialogTitle>
          <DialogDescription>
            Mentor tersimpan dan booking dicatat di akunmu, jadi bisa dibuka dari perangkat mana pun.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button asChild variant="outline">
            <Link to="/register" state={state} onClick={close}>
              Buat akun
            </Link>
          </Button>
          <Button asChild>
            <Link to="/login" state={state} onClick={close}>
              Masuk
            </Link>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
