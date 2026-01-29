import { useState } from "react";
import Card from "./Card";

const profiles = [
  { name: "Alice", title: "Developer" },
  { name: "Bob", title: "Designer" },
  { name: "Charlie", title: "Manager" },
  { name: "Diana", title: "Developer" },
];

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTitle, setSelectedTitle] = useState("");

  // Filter profiles by name and title
  const filteredProfiles = profiles.filter(profile => {
    const matchesName = profile.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTitle = selectedTitle ? profile.title === selectedTitle : true;
    return matchesName && matchesTitle;
  });

  // Get unique titles for dropdown
  const titles = [...new Set(profiles.map(p => p.title))];

  // Reset search and dropdown
  const handleReset = () => {
    setSearchTerm("");
    setSelectedTitle("");
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Profile App</h1>

      {/* Search input */}
      <input
        type="text"
        placeholder="Search by name"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ marginRight: "10px", padding: "5px" }}
      />

      {/* Dropdown filter */}
      <select
        value={selectedTitle}
        onChange={(e) => setSelectedTitle(e.target.value)}
        style={{ marginRight: "10px", padding: "5px" }}
      >
        <option value="">All Titles</option>
        {titles.map(title => (
          <option key={title} value={title}>{title}</option>
        ))}
      </select>

      {/* Reset button */}
      <button onClick={handleReset} style={{ padding: "5px 10px" }}>Reset</button>

      {/* Cards display */}
      <div style={{ display: "flex", flexWrap: "wrap", marginTop: "20px" }}>
        {filteredProfiles.length > 0 ? (
          filteredProfiles.map((profile, index) => (
            <Card key={index} name={profile.name} title={profile.title} />
          ))
        ) : (
          <p>No profiles found</p>
        )}
      </div>
    </div>
  );
}

export default App;
