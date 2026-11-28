import { useState } from "react";
import CreateDatabaseModal from "./CreateDatabaseModal";
import { Button } from "./ui/button";
import { FileEditIcon, Plus } from "lucide-react";

const Empty = () => {

  const [modalVisible, setModalVisible] = useState(false)

  /* 
    Instead have smth. like No dbs yet. Create 1 to get started. Create Db & Learn more buttons
  */
  return (
    <div className="w-screen h-screen p-2 ">
      <div className="relative w-full h-full bg-zinc-900/40 border border-zinc-700/70 rounded-md flex items-center justify-center">
        <div className="flex flex-col gap-2 items-center justify-center">
          <p className="w-2/3 text-center mb-6 text-neutral-300">
            Create or open a database to start working
          </p>
          <div className="flex gap-2 items-center">
            <Button onClick={() => setModalVisible(true)} className="cursor-pointer bg-emerald-800 hover:bg-emerald-900 text-foreground">
              <Plus className="opacity-88 size-4" />
              <p>New Database</p>
            </Button>
            <Button variant="outline" className="cursor-pointer flex items-center">
              <FileEditIcon className="opacity-88 size-4" />
              <p>Open an existing Database</p>
            </Button>
          </div>
        </div>
        { modalVisible ? <CreateDatabaseModal /> : <></> }
        
      </div>
    </div>
  );
};

export default Empty;
