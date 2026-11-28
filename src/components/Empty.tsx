import { Button } from "./ui/button";
import {FileEditIcon, Plus} from "lucide-react"

const Empty = () => {
  return (
    <div className="w-screen h-screen p-2">
      <div className="w-full h-full bg-zinc-800/40 border border-zinc-700/70 rounded-md flex items-center justify-center">
        <div className="flex flex-col gap-2 items-center justify-center">
          <p className="w-2/3 text-center mb-6 text-neutral-300">
            Create or open a database to start working
          </p>
          <div className="flex gap-2 items-center">
            <Button className="cursor-pointer bg-emerald-800 hover:bg-emerald-900 text-foreground">
              <Plus size={20} />
              <p>New Database</p>
            </Button>
            <Button variant="outline" className="cursor-pointer">
              <FileEditIcon size={20} />
              <p>Open an existing Database</p>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Empty;
