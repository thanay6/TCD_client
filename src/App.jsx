import { useEffect, useLayoutEffect, useMemo, useState } from 'react'
import './App.css'
import { consultants } from './data/directoryData.js'
import Header from './components/Header.jsx'
import HomePage from './components/HomePage.jsx'
import DirectoryPage from './components/DirectoryPage.jsx'
import ProfilePage from './components/ProfilePage.jsx'
import BookingPage from './components/BookingPage.jsx'
import PlansPage from './components/PlansPage.jsx'
import ContactPage from './components/ContactPage.jsx'
import ProjectPage from './components/ProjectPage.jsx'
import JoinPage from './components/JoinPage.jsx'
import SignInPage from './components/SignInPage.jsx'
import DashboardPage from './components/DashboardPage.jsx'
import Footer from './components/Footer.jsx'

function App() {
  const [page, setPage] = useState('home')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchText, setSearchText] = useState('')
  const [activeSearch, setActiveSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('')
  const [budgetFilter, setBudgetFilter] = useState('any')
  const [locationFilter, setLocationFilter] = useState('')
  const [availabilityFilter, setAvailabilityFilter] = useState('')
  const [languageFilter, setLanguageFilter] = useState('')
  const [tierFilter, setTierFilter] = useState('')
  const [sortMode, setSortMode] = useState('recommended')
  const [selectedConsultant, setSelectedConsultant] = useState(null)
  const [billingPeriod, setBillingPeriod] = useState('monthly')
  const [formMessage, setFormMessage] = useState('')
  const [chatOpen, setChatOpen] = useState(false)

  useLayoutEffect(() => {
    window.history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    window.history.replaceState(
      { page: 'home', consultantId: null },
      '',
      window.location.pathname,
    )

    function handlePopState(event) {
      const nextPage = event.state?.page
      if (!nextPage) return

      setPage(nextPage)
      setMobileMenuOpen(false)
      setFormMessage('')

      const consultantId = event.state?.consultantId
      if (consultantId != null) {
        setSelectedConsultant(consultants.find((consultant) => consultant.id === consultantId) ?? null)
      } else if (nextPage !== 'profile' && nextPage !== 'booking') {
        setSelectedConsultant(null)
      }

      window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const visibleConsultants = useMemo(() => {
    const query = activeSearch.trim().toLowerCase()
    const categoryTerms = {
      fractional: ['fractional', 'cto'],
      cloud: ['cloud', 'aws', 'devops', 'kubernetes'],
      web: ['react', 'node', 'typescript', 'wordpress', 'woocommerce', 'java', 'spring'],
      ai: ['ai', 'python', 'data'],
      product: ['product', 'ux', 'figma'],
      wordpress: ['wordpress', 'woocommerce'],
    }
    const results = consultants.filter((consultant) => {
      const matchesQuery =
        !query ||
        [consultant.name, consultant.role, consultant.location, ...consultant.skills]
          .join(' ')
          .toLowerCase()
          .includes(query)
      const terms = categoryTerms[categoryFilter.toLowerCase()]
      const matchesCategory =
        !categoryFilter ||
        (terms
          ? [...consultant.skills, consultant.role].some((value) =>
              terms.some((term) => value.toLowerCase().includes(term)),
            )
          : [...consultant.skills, consultant.role].some((value) =>
              value.toLowerCase().includes(categoryFilter.toLowerCase()),
            ))
      const matchesLocation =
        !locationFilter || consultant.location.toLowerCase().includes(locationFilter.toLowerCase())
      const matchesAvailability =
        !availabilityFilter || consultant.availability === availabilityFilter
      const matchesLanguage =
        !languageFilter || consultant.languages.includes(languageFilter)
      const matchesTier = !tierFilter || consultant.tier === tierFilter
      const matchesBudget =
        budgetFilter === 'any' ||
        (budgetFilter === 'under25' && consultant.rate < 25) ||
        (budgetFilter === '25-50' && consultant.rate >= 25 && consultant.rate <= 50) ||
        (budgetFilter === '50-100' && consultant.rate > 50 && consultant.rate <= 100) ||
        (budgetFilter === '100-200' && consultant.rate > 100 && consultant.rate <= 200) ||
        (budgetFilter === '200plus' && consultant.rate >= 200)
      return matchesQuery && matchesCategory && matchesLocation && matchesAvailability && matchesLanguage && matchesTier && matchesBudget
    })
    const tierRank = {
      'Exclusive Partner': 4,
      'Premium Consultant': 3,
      'Verified Consultant': 2,
      'Standard Member': 1,
    }
    return results.sort((first, second) => {
      if (sortMode === 'rate-low') return first.rate - second.rate
      if (sortMode === 'rate-high') return second.rate - first.rate
      return tierRank[second.tier] - tierRank[first.tier]
    })
  }, [activeSearch, budgetFilter, categoryFilter, locationFilter, availabilityFilter, languageFilter, tierFilter, sortMode])

  function navigate(nextPage, consultantId = selectedConsultant?.id ?? null) {
    if (nextPage !== page) {
      window.history.pushState(
        { page: nextPage, consultantId },
        '',
        nextPage === 'home' ? window.location.pathname : `#/${nextPage}`,
      )
    }
    setPage(nextPage)
    setMobileMenuOpen(false)
    setFormMessage('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function runSearch(query = searchText, category = '') {
    setSearchText(query)
    setActiveSearch(query)
    setCategoryFilter(category)
    navigate('directory')
  }

  function openProfile(consultant) {
    setSelectedConsultant(consultant)
    navigate('profile', consultant.id)
  }

  function submitForm(event, message) {
    event.preventDefault()
    setFormMessage(message)
  }

  return (
    <div className="site-shell">
      <Header
        page={page}
        navigate={navigate}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />

      <main>
        {page === 'home' && (
          <HomePage
            runSearch={runSearch}
            openProfile={openProfile}
            navigate={navigate}
            setChatOpen={setChatOpen}
          />
        )}
        {page === 'directory' && (
          <DirectoryPage
            consultants={visibleConsultants}
            searchText={searchText}
            runSearch={runSearch}
            categoryFilter={categoryFilter}
            setCategoryFilter={setCategoryFilter}
            budgetFilter={budgetFilter}
            setBudgetFilter={setBudgetFilter}
            locationFilter={locationFilter}
            setLocationFilter={setLocationFilter}
            availabilityFilter={availabilityFilter}
            setAvailabilityFilter={setAvailabilityFilter}
            languageFilter={languageFilter}
            setLanguageFilter={setLanguageFilter}
            tierFilter={tierFilter}
            setTierFilter={setTierFilter}
            sortMode={sortMode}
            setSortMode={setSortMode}
            openProfile={openProfile}
          />
        )}
        {page === 'profile' && (
          <ProfilePage
            consultant={selectedConsultant}
            navigate={navigate}
          />
        )}
        {page === 'booking' && (
          <BookingPage consultant={selectedConsultant} formMessage={formMessage} submitForm={submitForm} navigate={navigate} />
        )}
        {page === 'plans' && (
          <PlansPage
            billingPeriod={billingPeriod}
            setBillingPeriod={setBillingPeriod}
            navigate={navigate}
          />
        )}
        {page === 'contact' && (
          <ContactPage formMessage={formMessage} submitForm={submitForm} />
        )}
        {page === 'post-project' && (
          <ProjectPage formMessage={formMessage} submitForm={submitForm} />
        )}
        {page === 'join' && (
          <JoinPage formMessage={formMessage} submitForm={submitForm} navigate={navigate} />
        )}
        {page === 'signin' && (
          <SignInPage formMessage={formMessage} submitForm={submitForm} navigate={navigate} />
        )}
        {page === 'dashboard' && <DashboardPage navigate={navigate} />}
      </main>

      <Footer navigate={navigate} />

      <button
        className={`chat-launcher${chatOpen ? ' chat-launcher-open' : ''}`}
        type="button"
        aria-label={chatOpen ? 'Close AI consultant assistant' : 'Open AI consultant assistant'}
        onClick={() => setChatOpen(!chatOpen)}
      >
        {chatOpen ? '×' : <><span className="chat-spark">✳</span> Ask an expert</>}
      </button>
      {chatOpen && (
        <aside className="chat-panel" aria-label="Consultant matching assistant">
          <div className="chat-panel-head">
            <div className="chat-avatar">✳</div>
            <div><strong>Consultant match assistant</strong><span>Here to help you get started</span></div>
            <button type="button" aria-label="Close assistant" onClick={() => setChatOpen(false)}>×</button>
          </div>
          <div className="chat-message">
            Tell me what you are building, and I’ll help you explore the right kind of technical expertise.
          </div>
          <button className="button button-primary chat-match" type="button" onClick={() => { setChatOpen(false); navigate('post-project') }}>
            Get matched with consultants <span>→</span>
          </button>
          <p className="chat-note">Assistant available when consultant data is added.</p>
        </aside>
      )}
    </div>
  )
}

export default App
