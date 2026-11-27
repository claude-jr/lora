import Button from "@/components/ui/Button";
import { Plus } from "lucide-react";
export default function App() {
  return (
    <div className="screen w-screen h-screen flex p-2">
      <div className="container bg-zinc-900/50 flex items-center justify-center">
        <Button className="rounded-xl bg-emerald-800 hover:bg-emerald-900 py-2 px-4 flex gap-1 items-center cursor-pointer transition-colors">
          <Plus size={20} />
          <p>New Database</p>
        </Button>
      </div>
    </div>
  );
}
