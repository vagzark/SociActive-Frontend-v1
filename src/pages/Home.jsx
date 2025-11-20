// import React, { useState } from 'react';
// import Navbar from '../components/Navbar';
// import ActivityCard from '../components/ActivityCard';
// import StatusModal from '../components/StatusModal';
// import { activityService } from '../api/activityService';
// import { useAuth } from '../context/AuthContext';
// import useActivities from '../hooks/useActivities';
// import { ACTIVITY_TYPES, LOCATIONS } from '../utils/constants';
// import { Filter } from 'lucide-react';

// const Home = () => {
//   const { userId } = useAuth();
//   const { activities, loading, currentFilters, handleApplyFilters, refetch } = useActivities();
//   const [showFilters, setShowFilters] = useState(false);
//   const [pendingFilters, setPendingFilters] = useState(currentFilters);
//   const [modalMsg, setModalMsg] = useState(null);

//   const applyFilters = () => {
//     handleApplyFilters(pendingFilters);
//     setShowFilters(false);
//   }

//   const handleJoin = async (id) => {
//     try {
//         await activityService.joinActivity(userId, id);
//         setModalMsg({ type: 'success', text: 'Request sent!' });
//         refetch(); // Refresh list to show status change if needed
//     } catch (e) {
//         // FR - Selected upcoming activity has no available spots
//         setModalMsg({ type: 'error', text: 'This activity has no available spots!' });
//     }
//   };

//   // Logic for M-5: "No activities found" message after filtering
//   const handleNoActivities = () => {
//       setModalMsg({ type: 'error', text: 'No activities found!', filterAgain: true });
//   }

//   return (
//     <div className="container">
//       <Navbar />
      
//       <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
//         <h2>Upcoming Activities</h2>
//         <div style={{ display: 'flex', alignItems: 'center', gap: '5px', cursor: 'pointer' }} onClick={() => setShowFilters(!showFilters)}>
//             <Filter size={20} /> <span>Filters</span>
//         </div>
//       </div>

//       {showFilters && (
//         <div className="card">
//             <h3 style={{ marginBottom: '15px' }}>Filters</h3>
//             <div style={{ margin: '10px 0' }}>
//                 <label>Type</label>
//                 <select style={{ width: '100%', padding: '8px', borderRadius: '8px' }} 
//                     onChange={(e) => setPendingFilters({...pendingFilters, type: e.target.value})}>
//                     <option value="">All</option>
//                     {ACTIVITY_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
//                 </select>
//             </div>
//             <div style={{ margin: '10px 0' }}>
//                 <label>Location</label>
//                 <select style={{ width: '100%', padding: '8px', borderRadius: '8px' }}
//                     onChange={(e) => setPendingFilters({...pendingFilters, location: e.target.value})}>
//                     <option value="">All</option>
//                     {LOCATIONS.map(l => <option key={l} value={l}>{l}</option>)}
//                 </select>
//             </div>
//             {/* Other filters (Date, Participants, Difficulty) would go here */}
//             <button className="btn-primary" style={{ width: '100%', marginTop: '15px' }} onClick={applyFilters}>Apply</button>
//         </div>
//       )}

//       {loading && <p>Loading activities...</p>}
      
//       {/* SAFETY CHECK: Ensure activities is actually an array before checking length or mapping */}
//       {!loading && Array.isArray(activities) && activities.length === 0 && handleNoActivities()}
      
//       <div>
//         {/* SAFETY CHECK: Only map if it is an array */}
//         {Array.isArray(activities) ? activities.map(act => (
//           <ActivityCard key={act.activityId} activity={act} type="feed" onAction={handleJoin} />
//         )) : null}
//       </div>

//       {modalMsg && (
//         <StatusModal 
//             type={modalMsg.type} 
//             message={modalMsg.text} 
//             onClose={() => setModalMsg(null)}
//             actionLabel={modalMsg.filterAgain ? "Filter Again" : null}
//             onAction={modalMsg.filterAgain ? () => setModalMsg(null) : null}
//         />
//       )}
//     </div>
//   );
// };

// export default Home;

import React, { useState, useEffect } from 'react'; // Added useEffect import
import Navbar from '../components/Navbar';
import ActivityCard from '../components/ActivityCard';
import StatusModal from '../components/StatusModal';
import { activityService } from '../api/activityService';
import { useAuth } from '../context/AuthContext';
import useActivities from '../hooks/useActivities';
import { ACTIVITY_TYPES, LOCATIONS } from '../utils/constants';
import { Filter } from 'lucide-react';

const Home = () => {
  const { userId } = useAuth();
  const { activities, loading, currentFilters, handleApplyFilters, refetch } = useActivities();
  const [showFilters, setShowFilters] = useState(false);
  const [pendingFilters, setPendingFilters] = useState(currentFilters);
  const [modalMsg, setModalMsg] = useState(null);

  // --- FIX START: Use useEffect instead of direct call ---
  useEffect(() => {
    // Only trigger if loading is finished, we have data, and it's empty
    if (!loading && Array.isArray(activities) && activities.length === 0) {
        setModalMsg({ type: 'error', text: 'No activities found!', filterAgain: true });
    }
  }, [loading, activities]); // Only re-run when loading state or activities list changes
  // --- FIX END ---

  const applyFilters = () => {
    handleApplyFilters(pendingFilters);
    setShowFilters(false);
  }

  const handleJoin = async (id) => {
    try {
        await activityService.joinActivity(userId, id);
        setModalMsg({ type: 'success', text: 'Request sent!' });
        refetch(); 
    } catch (e) {
        setModalMsg({ type: 'error', text: 'This activity has no available spots!' });
    }
  };

  return (
    <div className="container">
      <Navbar />
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
        <h2>Upcoming Activities</h2>
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', cursor: 'pointer' }} onClick={() => setShowFilters(!showFilters)}>
            <Filter size={20} /> <span>Filters</span>
        </div>
      </div>

      {showFilters && (
        <div className="card">
            <h3 style={{ marginBottom: '15px' }}>Filters</h3>
            <div style={{ margin: '10px 0' }}>
                <label>Type</label>
                <select style={{ width: '100%', padding: '8px', borderRadius: '8px' }} 
                    onChange={(e) => setPendingFilters({...pendingFilters, type: e.target.value})}>
                    <option value="">All</option>
                    {ACTIVITY_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
            </div>
            <div style={{ margin: '10px 0' }}>
                <label>Location</label>
                <select style={{ width: '100%', padding: '8px', borderRadius: '8px' }}
                    onChange={(e) => setPendingFilters({...pendingFilters, location: e.target.value})}>
                    <option value="">All</option>
                    {LOCATIONS.map(l => <option key={l} value={l}>{l}</option>)}
                </select>
            </div>
            <button className="btn-primary" style={{ width: '100%', marginTop: '15px' }} onClick={applyFilters}>Apply</button>
        </div>
      )}

      {loading && <p>Loading activities...</p>}
      
      <div>
        {/* Only map if it is an array */}
        {Array.isArray(activities) ? activities.map(act => (
          <ActivityCard key={act.activityId} activity={act} type="feed" onAction={handleJoin} />
        )) : null}
      </div>

      {modalMsg && (
        <StatusModal 
            type={modalMsg.type} 
            message={modalMsg.text} 
            onClose={() => setModalMsg(null)}
            actionLabel={modalMsg.filterAgain ? "Filter Again" : null}
            onAction={modalMsg.filterAgain ? () => setModalMsg(null) : null}
        />
      )}
    </div>
  );
};

export default Home;