import CreateDatabaseModal from "./components/CreateDatabaseModal";
import DatabaseList from "./components/DatabaseList";
import Empty from "./components/Empty";

export default function App() {
  return (
    <div className="w-screen h-screen p-2 ">
      <div className="relative w-full h-full bg-zinc-900/40 border border-zinc-700/70 rounded-md">
        {/* <Empty /> */}
        <DatabaseList />
        {/* <CreateDatabaseModal /> */}
      </div>
    </div>
  );
}
