import { useState } from "react";
import Checkbox from "./components/ui/Checkbox";
import Button from "./components/ui/Button";

// Main Page Selector Component
const App = () => {
  const [selectedPages, setSelectedPages] = useState([]);

  const pages = [
    { id: "all", label: "All pages" },
    { id: "page1", label: "Page 1" },
    { id: "page2", label: "Page 2" },
    { id: "page3", label: "Page 3" },
    { id: "page4", label: "Page 4" },
  ];

  const pageIds = pages.slice(1).map((p) => p.id);
  const allChecked = pageIds.every((id) => selectedPages.includes(id));
  const someChecked = selectedPages.length > 0 && !allChecked;

  const handleAllPagesToggle = () => {
    if (allChecked) {
      setSelectedPages([]);
    } else {
      setSelectedPages([...pageIds]);
    }
  };

  const handlePageToggle = (pageId) => {
    if (pageId === "all") {
      handleAllPagesToggle();
      return;
    }

    setSelectedPages((prev) => (prev.includes(pageId) ? prev.filter((id) => id !== pageId) : [...prev, pageId]));
  };

  // List Item Component
  const ListItem = ({ label, checked, indeterminate, onToggle, showBorder }) => {
    return (
      <div className={`flex items-center justify-between py-4 ${showBorder ? "border-b border-[#CDCDCD]" : ""}`}>
        <span className="text-gray-800 text-base font-normal">{label}</span>
        <Checkbox checked={checked} indeterminate={indeterminate} onChange={onToggle} />
      </div>
    );
  };

  return (
    <div className="text-[#1F2128] min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-md card-shadow w-full max-w-md px-[15px] py-5">
        <div className="space-y-0 px-[7px]">
          {pages.map((page, index) => {
            const isChecked = page.id === "all" ? allChecked : selectedPages.includes(page.id);
            const isIndeterminate = page.id === "all" && someChecked;

            return (
              <ListItem
                key={page.id}
                label={page.label}
                checked={isChecked}
                indeterminate={isIndeterminate}
                onToggle={() => handlePageToggle(page.id)}
                showBorder={index === 0 || index === pages.length - 1}
              />
            );
          })}
        </div>

        <div className="mt-6">
          <Button disabled={!allChecked} onClick={console.log("Hire me to unclock this functionality!")}>
            Done
          </Button>
        </div>
      </div>
    </div>
  );
};

export default App;
