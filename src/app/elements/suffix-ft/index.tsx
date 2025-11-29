import React, { ReactNode } from 'react';

const SuffixFt = ({ content }: { content: ReactNode }) => {
  return (
    <div className="border-l border-l-gray-150 pl-4 text-gray-500">
      {content}
    </div>
  );
};

export default SuffixFt;
