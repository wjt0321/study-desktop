import { useState } from "react";
import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export default function ExitButton() {
  const [exited, setExited] = useState(false);

  const handleExit = async () => {
    try {
      await fetch("/api/exit", {
        method: "POST",
        keepalive: true,
      });
    } catch {
      // Server may already be shutting down; continue to close the window.
    }
    setExited(true);
    window.close();
    // If the browser blocks window.close(), show a friendly exited overlay.
    setTimeout(() => {
      // Keep overlay visible.
    }, 0);
  };

  if (exited) {
    return (
      <div className="fixed inset-0 z-[100] bg-[#FFE066] flex flex-col items-center justify-center p-6 text-center">
        <div className="bg-white rounded-3xl p-8 neo-border max-w-sm w-full">
          <div className="text-5xl mb-4">👋</div>
          <h2 className="text-2xl font-extrabold text-[#2C3E50] mb-2">
            已退出学习打卡
          </h2>
          <p className="text-[#7F8C8D] font-medium">
            服务已经停止，请关闭这个窗口
          </p>
        </div>
      </div>
    );
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button
          size="sm"
          className="bg-[#FF6B6B] hover:bg-[#FF6B6B]/90 text-white border-[2px] border-[#2C3E50] rounded-full font-bold shadow-sm neo-border-sm px-3 gap-1.5"
        >
          <LogOut className="w-4 h-4" />
          <span>退出</span>
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent className="rounded-3xl border-[3px] border-[#2C3E50] neo-border max-w-sm">
        <AlertDialogHeader>
          <AlertDialogTitle className="text-xl font-extrabold text-[#2C3E50] text-center">
            确认退出？
          </AlertDialogTitle>
          <AlertDialogDescription className="text-center text-[#7F8C8D] font-medium">
            退出后会停止服务并关闭项目
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="flex-col-reverse sm:flex-col-reverse gap-2 mt-4">
          <AlertDialogCancel className="w-full rounded-2xl border-[2px] border-[#2C3E50] bg-white text-[#2C3E50] font-bold hover:bg-[#F8F9FA]">
            取消
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={handleExit}
            className="w-full rounded-2xl bg-[#FF6B6B] hover:bg-[#FF6B6B]/90 text-white border-[2px] border-[#2C3E50] font-bold"
          >
            退出
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
