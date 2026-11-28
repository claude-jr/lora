import { XIcon } from "lucide-react";
import { Button } from "./ui/button";

const CreateDatabaseModal = () => {
  return (
    <div className="modal w-full h-full backdrop-blur-2xl absolute top-0 left-0 rounded-md flex items-center justify-center">
      <div className="card w-110 shadow-xl shadow-neutral-950/90 bg-neutral-900/60 border border-neutral-700/70 rounded-xl p-6 pb-5 flex flex-col gap-5">
        <div className="flex justify-end ">
          <Button
            variant="ghost"
            size="icon"
            className="cursor-pointer text-neutral-400/80"
          >
            <XIcon />
          </Button>
        </div>
        <p className="text-xl -mt-6 flex flex-col gap-0.5">
          <span>New Database</span>
          <span className="text-sm text-neutral-300">Create a new database project</span>
        </p>
        <div className="flex flex-col gap-3.5">
          <div className="flex flex-col gap-1">
            <p className="text-neutral-300 text-sm">Name</p>
            <input
              type="text"
              name=""
              id=""
              placeholder="Enter database name (max. 10)"
              className="p-2 px-3 border border-neutral-700 rounded-lg text-sm text-neutral-300 bg-neutral-800/50"
            />
          </div>
          <div className="flex flex-col gap-1">
            <p className="text-neutral-300 text-sm flex items-center gap-1">
              <span>Description</span>{" "}
              <span className="tag uppercase text-[12px] bg-neutral-700/80 py-0.5 px-1 rounded text-neutral-300 -mb-px flex items-center">
                <span className="-mb-px">Optional</span>
              </span>
            </p>
            <input
              type="text"
              name=""
              id=""
              placeholder="Enter description (max. 30)"
              className="p-2 px-3 border border-neutral-700 rounded-lg text-sm text-neutral-300 bg-neutral-800/50 "
            />
          </div>
        </div>
        <div className="w-full mt-1 flex justify-end gap-1.5">
          <Button variant="outline" className="cursor-pointer text-foreground py-4">
            Cancel
          </Button>
          <Button className="cursor-pointer bg-emerald-800 hover:bg-emerald-900 focus:bg-emerald-900 focus-visible:ring-emerald-900  text-foreground py-4">
            Create Database
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CreateDatabaseModal;
