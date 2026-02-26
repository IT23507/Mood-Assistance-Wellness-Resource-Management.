import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import StudentNavbar from '../components/StudentNavbar';

export default function WellnessCenter() {
  const userId = localStorage.getItem('userId');
  const itNumber = localStorage.getItem('itNumber'); // Fetch IT number from localStorage
  const [goals, setGoals] = useState([]);
  const [title, setTitle] = useState('');
  const [targetDate, setTargetDate] = useState('');
  const [category, setCategory] = useState('Personal');
  const [priority, setPriority] = useState('Medium');
  const [searchQuery, setSearchQuery] = useState('');

  const todayStr = new Date().toISOString().split('T')[0];

  useEffect(() => {
    fetchGoals();
  }, []);

  const fetchGoals = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/goals/${userId}`);
      setGoals(res.data);
    } catch (err) {
      console.error("Error fetching goals");
    }
  };

  const totalGoals = goals.length;
  const completedGoals = goals.filter(g => g.isCompleted).length;
  const progressPercentage = totalGoals > 0 ? Math.round((completedGoals / totalGoals) * 100) : 0;

  const addGoal = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/goals', { 
        userId, title, targetDate, category, priority 
      });
      setTitle(''); setTargetDate(''); setCategory('Personal'); setPriority('Medium');
      fetchGoals();
    } catch (err) {
      alert(err.response?.data?.msg || "Error adding goal");
    }
  };

  const markComplete = async (goalId) => {
    try {
      await axios.put(`http://localhost:5000/api/goals/complete/${goalId}`);
      fetchGoals();
    } catch (err) {
      alert("Error marking as complete");
    }
  };

  const isOverdue = (date, isCompleted) => {
    if (isCompleted) return false;
    return new Date(date).setHours(0,0,0,0) < new Date().setHours(0,0,0,0);
  };

  const filteredGoals = goals.filter(goal => 
    goal.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div style={styles.pageContainer}>
      <StudentNavbar />
      
      {/* Top Floating Header */}
      <div style={styles.headerSection}>
        <div style={styles.headerContent}>
          <div style={styles.titleArea}>
            <h1 style={styles.mainTitle}>Wellness <span style={{color: '#10b981'}}>Center</span></h1>
            <p style={styles.subTitle}>Design your future, one habit at a time.</p>
          </div>
          
          <div style={styles.actionRow}>
            <div style={styles.searchBox}>
              <span style={styles.searchIcon}>🔍</span>
              <input 
                style={styles.searchInput} 
                placeholder="Search milestones..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Link to="/wellness/history" style={styles.archiveBtn}>📜 Archive</Link>
          </div>
        </div>
      </div>

      <div style={styles.contentWrapper}>
        
        {/* Analytics Bento Box */}
        <div style={styles.statsGrid}>
          <div style={styles.progressCard}>
            <div style={styles.progressText}>
              <span style={styles.statLabel}>Success Rate</span>
              <h2 style={styles.statNumber}>{progressPercentage}%</h2>
              <p style={styles.statDesc}>{completedGoals} of {totalGoals} tasks crushed</p>
            </div>
            <div style={styles.progressCircle}>
               {/* Visual Ring Representation */}
               <div style={{...styles.ringBase, borderRightColor: progressPercentage > 50 ? '#10b981' : '#e2e8f0'}}>
                  <div style={styles.ringInner}>{completedGoals}</div>
               </div>
            </div>
          </div>

          <div style={styles.infoCard}>
             <div style={{...styles.iconBox, background: '#eff6ff', color: '#3b82f6'}}>🔥</div>
             <div style={styles.infoText}>
                <h4>Streak</h4>
                <p>4 Days Strong</p>
             </div>
          </div>

          <div style={styles.infoCard}>
             <div style={{...styles.iconBox, background: '#fef2f2', color: '#ef4444'}}>🎯</div>
             <div style={styles.infoText}>
                <h4>Focus</h4>
                <p>{category} Expert</p>
             </div>
          </div>
        </div>

        <div style={styles.mainLayout}>
          
          {/* Goal Creator - Sticky Sidebar Style */}
          <aside style={styles.sidebar}>
            <div style={styles.formContainer}>
              <h3 style={styles.sectionHeading}>Launch Milestone</h3>
              <form onSubmit={addGoal} style={styles.form}>
                <div style={styles.inputGroup}>
                  <label style={styles.label}>Goal Name</label>
                  <input style={styles.input} type="text" placeholder="e.g. Morning Yoga" value={title} onChange={(e) => setTitle(e.target.value)} required />
                </div>
                
                <div style={styles.row}>
                  <div style={styles.inputGroup}>
                    <label style={styles.label}>Priority</label>
                    <select style={styles.input} value={priority} onChange={(e) => setPriority(e.target.value)}>
                      <option>Low</option><option>Medium</option><option>High</option>
                    </select>
                  </div>
                  <div style={styles.inputGroup}>
                    <label style={styles.label}>Date</label>
                    <input style={styles.input} type="date" value={targetDate} min={todayStr} onChange={(e) => setTargetDate(e.target.value)} required />
                  </div>
                </div>

                <button style={styles.submitBtn}>Start Journey</button>
              </form>
            </div>
          </aside>

          {/* Goals Feed */}
          <main style={styles.goalFeed}>
            {filteredGoals.length > 0 ? (
              <div style={styles.goalGrid}>
                {filteredGoals.map((goal) => {
                  const overdue = isOverdue(goal.targetDate, goal.isCompleted);
                  return (
                    <div key={goal._id} style={{
                      ...styles.goalCard,
                      borderLeft: overdue ? '6px solid #ef4444' : goal.isCompleted ? '6px solid #10b981' : '6px solid #3b82f6'
                    }}>
                      <div style={styles.cardHeader}>
                        <span style={{...styles.badge, background: '#f1f5f9'}}>{goal.category}</span>
                        <span style={{
                          ...styles.priorityDot, 
                          background: goal.priority === 'High' ? '#ef4444' : goal.priority === 'Medium' ? '#f59e0b' : '#3b82f6'
                        }}></span>
                      </div>
                      
                      <h3 style={{...styles.goalTitle, textDecoration: goal.isCompleted ? 'line-through' : 'none'}}>
                        {goal.title}
                      </h3>
                      
                      <div style={styles.cardFooter}>
                        <div style={styles.dateInfo}>
                          <span style={styles.dateLabel}>Deadline</span>
                          <span style={{...styles.dateValue, color: overdue ? '#ef4444' : '#64748b'}}>
                            {new Date(goal.targetDate).toLocaleDateString('en-GB')}
                          </span>
                        </div>
                        
                        {!goal.isCompleted ? (
                          <button onClick={() => markComplete(goal._id)} style={styles.completeBtn}>Done</button>
                        ) : (
                          <span style={styles.achievedLabel}>Achieved ✔</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div style={styles.emptyState}>
                <p>No milestones found. Add one to begin.</p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

const styles = {
  pageContainer: {
    minHeight: '100vh',
    background: '#f8fafc',
    fontFamily: "'Inter', sans-serif",
    color: '#1e293b'
  },
  headerSection: {
    background: '#ffffff',
    padding: '40px 20px',
    borderBottom: '1px solid #e2e8f0',
    marginBottom: '40px'
  },
  headerContent: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '20px'
  },
  mainTitle: { fontSize: '2.5rem', fontWeight: '900', letterSpacing: '-1px', margin: 0 },
  subTitle: { color: '#64748b', marginTop: '5px', fontWeight: '500' },
  actionRow: { display: 'flex', gap: '15px', alignItems: 'center' },
  searchBox: { position: 'relative', display: 'flex', alignItems: 'center' },
  searchIcon: { position: 'absolute', left: '12px' },
  searchInput: {
    padding: '12px 15px 12px 40px',
    borderRadius: '12px',
    border: '1px solid #e2e8f0',
    outline: 'none',
    width: '250px',
    fontSize: '14px'
  },
  archiveBtn: { textDecoration: 'none', background: '#eff6ff', color: '#1d4ed8', padding: '12px 20px', borderRadius: '12px', fontWeight: '700', fontSize: '13px' },
  contentWrapper: { maxWidth: '1200px', margin: '0 auto', padding: '0 20px' },
  statsGrid: { display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '20px', marginBottom: '40px' },
  progressCard: {
    background: '#ffffff', padding: '30px', borderRadius: '24px', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.05)',
    display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid #f1f5f9'
  },
  statLabel: { textTransform: 'uppercase', fontSize: '11px', fontWeight: '800', color: '#94a3b8', tracking: '1px' },
  statNumber: { fontSize: '3rem', fontWeight: '900', margin: '5px 0' },
  statDesc: { fontSize: '13px', color: '#64748b' },
  ringBase: { width: '80px', height: '80px', borderRadius: '50%', border: '8px solid #f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  ringInner: { fontWeight: '900', fontSize: '20px' },
  infoCard: { background: '#ffffff', padding: '20px', borderRadius: '24px', display: 'flex', alignItems: 'center', gap: '15px', border: '1px solid #f1f5f9' },
  iconBox: { width: '50px', height: '50px', borderRadius: '15px', display: 'flex', alignItems: 'center', justifyCenter: 'center', fontSize: '20px' },
  infoText: { h4: { margin: 0, fontSize: '12px', color: '#94a3b8' }, p: { margin: 0, fontWeight: '800' } },
  mainLayout: { display: 'grid', gridTemplateColumns: '350px 1fr', gap: '40px', alignItems: 'start' },
  formContainer: { background: '#ffffff', padding: '30px', borderRadius: '24px', border: '1px solid #f1f5f9', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)' },
  sectionHeading: { fontSize: '1.2rem', fontWeight: '800', marginBottom: '20px', textTransform: 'uppercase' },
  inputGroup: { marginBottom: '15px', display: 'flex', flexDirection: 'column' },
  label: { fontSize: '11px', fontWeight: '700', marginBottom: '5px', color: '#64748b' },
  input: { padding: '12px', borderRadius: '10px', border: '1px solid #e2e8f0', outline: 'none' },
  row: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' },
  submitBtn: { background: '#1e293b', color: '#fff', padding: '15px', borderRadius: '12px', border: 'none', fontWeight: '800', cursor: 'pointer', marginTop: '10px' },
  goalGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' },
  goalCard: { background: '#fff', padding: '25px', borderRadius: '20px', boxShadow: '0 2px 4px rgba(0,0,0,0.02)', transition: 'transform 0.2s', border: '1px solid #f1f5f9' },
  cardHeader: { display: 'flex', justifyContent: 'space-between', marginBottom: '15px' },
  badge: { fontSize: '10px', fontWeight: '800', padding: '4px 10px', borderRadius: '6px', color: '#64748b' },
  priorityDot: { width: '8px', height: '8px', borderRadius: '50%' },
  goalTitle: { fontSize: '1.4rem', fontWeight: '800', margin: '0 0 20px 0', lineHeight: '1.2' },
  cardFooter: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #f1f5f9', paddingTop: '15px' },
  dateLabel: { display: 'block', fontSize: '10px', color: '#94a3b8', fontWeight: '700' },
  dateValue: { fontSize: '12px', fontWeight: '700' },
  completeBtn: { background: '#10b981', color: '#fff', border: 'none', padding: '8px 15px', borderRadius: '8px', fontWeight: '800', cursor: 'pointer', fontSize: '12px' },
  achievedLabel: { color: '#10b981', fontWeight: '800', fontSize: '12px' },
  emptyState: { textAlign: 'center', padding: '100px 0', color: '#94a3b8' }
};