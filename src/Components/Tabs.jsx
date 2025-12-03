import React, { useState } from 'react';
import '../Styles/Tabs.css'; // We will create this file next

const Tabs = ({ tabsData }) => {
  // Set the initial active tab to the first one in the array
  const [activeTab, setActiveTab] = useState(tabsData[0].label);

  return (
    <div className="tabs-container">
      {/* Tab Buttons/Navigation */}
      <div className="tabs-nav">
        {tabsData.map((tab) => (
          <button
            key={tab.label}
            // Dynamically apply the 'active' class if this is the current tab
            className={`tab-button ${activeTab === tab.label ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.label)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="tab-content">
        {tabsData.map((tab) => (
          <div
            key={tab.label}
            // Only show the content that matches the active tab
            className={`tab-panel ${activeTab === tab.label ? 'active' : ''}`}
          >
            {/* Render the content (which can be a string or another component) */}
            {tab.content}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Tabs;
