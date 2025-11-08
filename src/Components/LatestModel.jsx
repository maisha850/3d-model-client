import React, { use } from 'react';
import ModelCard from '../Pages/ModelCard';

const LatestModel = ({latestModelPro}) => {
    const data = use(latestModelPro)
    return (
        <div>
             <div className="grid md:grid-cols-3  gap-3">
         {data.map(model => <ModelCard key={model._id} model={model}/>)}
      </div>
        </div>
    );
};

export default LatestModel;