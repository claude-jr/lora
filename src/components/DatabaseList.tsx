import { databases } from "@/lib/dummy";
import DatabaseItem from "./DatabaseItem";

const DatabaseList = () => {
  return (
    <div className="w-full h-full p-8 px-16 flex flex-col gap-7">
      <div>
        <p className="text-2xl mt-5">Your Databases</p>
      </div>
      <div className="h-full flex bg-amber-900/0 relative overflow-hidden">
        <div className="h-full w-full pr-3 flex flex-col gap-2 bg-lime-900/0 max-h-full overflow-y-auto">
          {databases.map((db, i) => (
            <DatabaseItem
              key={i}
              name={db.name}
              description={db.description}
              modified={db.modified}
              tables={db.tables}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default DatabaseList;
