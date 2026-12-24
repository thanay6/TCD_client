import { useEffect, useRef, useState } from 'react'

const MESSAGE_LIMIT = 2500

export default function ConsultantContact({ consultant }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [contactType, setContactType] = useState('')
  const [draft, setDraft] = useState('')
  const [messages, setMessages] = useState([])
  const [notice, setNotice] = useState('')
  const textareaRef = useRef(null)

  const firstName = consultant.name.split(' ')[0]
  const prompts = [
    `Hi ${firstName}, can you help me with a project?`,
    `Could you share your availability?`,
    `Can you tell me more about your ${consultant.skills[0]} experience?`,
  ]

  useEffect(() => {
    function handleEscape(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        setContactType('')
      }
    }

    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [])

  useEffect(() => {
    if (contactType) textareaRef.current?.focus()
  }, [contactType])

  function startConversation(type) {
    setContactType(type)
    setMenuOpen(false)
    setNotice('')
  }

  function sendMessage(event) {
    event.preventDefault()
    const message = draft.trim()
    if (!message) return

    setMessages((currentMessages) => [...currentMessages, message])
    setDraft('')
    setNotice(`Your message to ${firstName} has been sent.`)
  }

  return (
    <>
      <div className="consultant-contact">
        <button
          className="button button-outline button-full consultant-contact-trigger"
          type="button"
          aria-haspopup="menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          Contact {firstName} <span aria-hidden="true">{menuOpen ? '⌃' : '⌄'}</span>
        </button>
        {menuOpen && (
          <div className="consultant-contact-menu" role="menu" aria-label={`Contact ${firstName}`}>
            <strong>How can I help?</strong>
            <button type="button" role="menuitem" onClick={() => startConversation('quote')}>
              <span className="contact-menu-icon" aria-hidden="true">▤</span>
              <span>Get a quote</span>
              <span className="contact-menu-arrow" aria-hidden="true">→</span>
            </button>
            <button type="button" role="menuitem" onClick={() => startConversation('question')}>
              <span className="contact-menu-icon" aria-hidden="true">▱</span>
              <span>Ask a question</span>
              <span className="contact-menu-arrow" aria-hidden="true">→</span>
            </button>
          </div>
        )}
      </div>

      {contactType && (
        <aside className="consultant-message-panel" aria-label={`Message ${consultant.name}`}>
          <div className="consultant-message-header">
            <div className={`consultant-avatar avatar-${consultant.color}`}>{consultant.initials}</div>
            <div className="consultant-message-heading">
              <strong>Message {consultant.name}</strong>
              <span><i /> {consultant.availability}</span>
            </div>
            <button
              type="button"
              className="consultant-message-close"
              aria-label="Close message panel"
              onClick={() => setContactType('')}
            >
              ×
            </button>
          </div>

          <div className="consultant-message-content">
            <p className="consultant-message-intro">
              {contactType === 'quote'
                ? `Tell ${firstName} about your project to get a quote. Include the requirements, timeline, and budget if you know them.`
                : `Ask ${firstName} a question about their experience, availability, or how they could help with your project.`}
            </p>
            {messages.map((message, index) => (
              <p className="consultant-sent-message" key={`${index}-${message}`}>{message}</p>
            ))}
            {notice && <p className="consultant-message-notice" role="status">{notice}</p>}
          </div>

          <div className="consultant-message-prompts" aria-label="Suggested messages">
            {prompts.map((prompt) => (
              <button type="button" key={prompt} onClick={() => { setDraft(prompt); setNotice('') }}>
                {prompt}
              </button>
            ))}
          </div>

          <form className="consultant-message-form" onSubmit={sendMessage}>
            <textarea
              ref={textareaRef}
              aria-label="Your message"
              maxLength={MESSAGE_LIMIT}
              value={draft}
              onChange={(event) => { setDraft(event.target.value); setNotice('') }}
              onKeyDown={(event) => {
                if (event.key === 'Enter' && !event.shiftKey) {
                  event.preventDefault()
                  event.currentTarget.form?.requestSubmit()
                }
              }}
              placeholder={`Write a message to ${firstName}...`}
              rows="3"
            />
            <div className="consultant-message-form-bottom">
              <span>{draft.length}/{MESSAGE_LIMIT}</span>
              <button className="button button-primary" type="submit" disabled={!draft.trim()}>
                Send message <span aria-hidden="true">→</span>
              </button>
            </div>
          </form>
        </aside>
      )}
    </>
  )
}
