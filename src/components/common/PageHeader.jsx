import React from "react";

const PageHeader = ({
  icon,
  title,
  description,
  searchComponent,
  filterComponent,
  actionButton,
}) => {
  return (
    <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">

      {/* Left Section */}
      <div className="flex items-center gap-3">
        <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
          {icon}
        </div>

        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            {title}
          </h1>

          {description && (
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              {description}
            </p>
          )}
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-2 w-full lg:w-auto">
        {searchComponent}
        {filterComponent}
        {actionButton}
      </div>
    </div>
  );
};

export default PageHeader;