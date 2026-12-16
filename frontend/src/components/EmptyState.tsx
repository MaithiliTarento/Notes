import React from 'react';

interface EmptyStateProps{
    title:string;
    description:string;
    action?:React.ReactNode
}

export function EmptyState({title,description,action}:EmptyStateProps){
    return(
     <div className="flex flex-col items-centre justify-center p-8 text-center border-2 border-dash border-grey-200 rounded-lg">
     <h3 className="text-lg font-semibold text-gray-800 mb-1">{title}</h3>
     <p className="text-sm text-gray-500 mb-4">{description}</p>
     {action && <div>{action}</div>}
     </div>
  );
}

export default EmptyState;
 