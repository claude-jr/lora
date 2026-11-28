import { Button } from "./ui/button";
import { FileEditIcon, Plus } from "lucide-react";

const Empty = () => {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="flex flex-col gap-1 items-center justify-center">
        <div className="w-3/4 text-center mb-6 text-neutral-300">
          <p className="text-xl">No project yet...</p>
          <p className="text-neutral-400 mt-1">Create a database to get started.</p>
        </div>
        <div className="flex gap-2 items-center">
          <Button className="cursor-pointer bg-emerald-800 hover:bg-emerald-900 text-foreground">
            <Plus className="opacity-88 size-4" />
            <p>New Database</p>
          </Button>
          <Button variant="outline" className="cursor-pointer flex items-center">
            <FileEditIcon className="opacity-88 size-3.5" />
            <p>Open an existing Database</p>
          </Button>
        </div>
      </div>
    </div>
    // {/* {modalVisible ? <CreateDatabaseModal /> : <></>} */}
    // {modalVisible ? <DatabaseList /> : <></>}
  );
};

export default Empty;
