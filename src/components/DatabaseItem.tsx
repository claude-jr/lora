import { Button } from "./ui/button";
import { Clock8, Ellipsis, Table2 } from "lucide-react";

export type DatabaseItemProps = {
  name: string;
  description: string;
  modified: string;
  tables: DatabaseTable[];
};

export type DatabaseTable = {
  name: string;
  numFields: number;
  numRows: number;
};

const DatabaseItem = ({ name, description, modified, tables }: DatabaseItemProps) => {
  return (
    <div className="db-item w-full flex gap-6 p-5 bg-neutral-900 hover:bg-neutral-800/50 transition-colors rounded-xl cursor-pointer">
      <div className="w-full flex flex-col gap-4.5">
        <div className="w-full">
          <p className="db-name text-neutral-200">{name}</p>
          <p className="db-desc text-neutral-400 text-sm mt-1">{description}</p>
        </div>
        <div className="tags flex gap-1">
          <div className="tag flex items-center gap-1.5 text-xs text-neutral-400 border p-0.5 px-2 rounded-full">
            <Clock8 size={13} className="text-neutral-300"/> <span>{modified}</span>
          </div>
          <div className="tag flex items-center gap-1.5 text-xs text-neutral-400 border p-0.5 px-2 rounded-full">
            <Table2 size={13} className="text-neutral-300"/> <span>{tables.length} tables</span>
          </div>
        </div>
      </div>
      <div className="">
        <Button size={"icon-sm"} variant={"secondary"} className="cursor-pointer">
          <Ellipsis />
        </Button>
      </div>
    </div>
  );
};

export default DatabaseItem;
