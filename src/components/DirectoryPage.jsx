import { budgets } from '../data/directoryData.js'
import SearchBar from './SearchBar.jsx'
import ConsultantCard from './ConsultantCard.jsx'
export default function DirectoryPage({
  consultants: people, searchText, runSearch, categoryFilter, setCategoryFilter,
  budgetFilter, setBudgetFilter, locationFilter, setLocationFilter, availabilityFilter,
  setAvailabilityFilter, languageFilter, setLanguageFilter, tierFilter, setTierFilter,
  sortMode, setSortMode, openProfile,
}) {
  return (
    <div className="page-background">
      <section className="directory-intro">
        <div className="eyebrow">THE CONSULTANT DIRECTORY</div>
        <h1>Find expertise for<br />your next <span>challenge.</span></h1>
        <p>Compare independent technical consultants by skill, experience, availability, and budget.</p>
        <SearchBar compact initialValue={searchText} onSearch={(query) => runSearch(query)} />
      </section>
      <section className="directory-layout section">
        <aside className="filter-panel">
          <div className="filter-panel-heading"><h2>Refine your search</h2><button type="button" onClick={() => { runSearch(''); setBudgetFilter('any'); setLocationFilter(''); setAvailabilityFilter(''); setLanguageFilter(''); setTierFilter('') }}>Clear all</button></div>
          <label className="filter-label">Technical skill or role<input value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value)} placeholder="e.g. Python" /></label>
          <label className="filter-label">Location<input value={locationFilter} onChange={(event) => setLocationFilter(event.target.value)} placeholder="City or country" /></label>
          <label className="filter-label">Hourly budget<select value={budgetFilter} onChange={(event) => setBudgetFilter(event.target.value)}>{budgets.map((budget) => <option value={budget.value} key={budget.value}>{budget.label}</option>)}</select></label>
          <label className="filter-label">Availability<select value={availabilityFilter} onChange={(event) => setAvailabilityFilter(event.target.value)}><option value="">Any availability</option><option>Available today</option><option>Available this week</option><option>Available in 2 weeks</option></select></label>
          <label className="filter-label">Language<select value={languageFilter} onChange={(event) => setLanguageFilter(event.target.value)}><option value="">Any language</option>{['English', 'Hindi', 'Marathi', 'Gujarati', 'Spanish', 'Korean', 'Mandarin', 'Portuguese'].map((language) => <option key={language}>{language}</option>)}</select></label>
          <label className="filter-label">Membership<select value={tierFilter} onChange={(event) => setTierFilter(event.target.value)}><option value="">All membership levels</option><option>Standard Member</option><option>Verified Consultant</option><option>Premium Consultant</option><option>Exclusive Partner</option></select></label>
          <div className="filter-note"><span>i</span><p>Consultant badges reflect membership tier. Completed projects are reviewed by the directory team.</p></div>
        </aside>
        <div className="directory-results">
          <div className="results-heading"><div><div className="eyebrow">CONSULTANT MATCHES</div><h2>{people.length} consultants to explore</h2></div><label className="sort-label">Sort by<select value={sortMode} onChange={(event) => setSortMode(event.target.value)}><option value="recommended">Recommended</option><option value="rate-low">Rate: low to high</option><option value="rate-high">Rate: high to low</option></select></label></div>
          <div className="directory-card-list">
            {people.map((consultant) => <ConsultantCard key={consultant.id} consultant={consultant} onOpen={() => openProfile(consultant)} />)}
            {people.length === 0 && <div className="empty-results"><span>⌕</span><h3>No exact matches yet</h3><p>Try a broader skill, a different budget, or clear a filter to see more consultants.</p><button className="button button-primary" type="button" onClick={() => { runSearch(''); setBudgetFilter('any'); setLocationFilter(''); setAvailabilityFilter(''); setLanguageFilter(''); setTierFilter('') }}>Clear filters</button></div>}
          </div>
        </div>
      </section>
    </div>
  )
}
