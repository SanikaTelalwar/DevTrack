
import { useEffect, useMemo, useState } from 'react'
import axios from 'axios'
import {
  Bug, LayoutDashboard, Plus, Search, RefreshCw,
  Trash2, Pencil, X, AlertCircle, CheckCircle2,
  Clock3, CircleDot, Filter, Code2
} from 'lucide-react'
import './App.css'

const API = 'http://localhost:5000/api/bugs'

const emptyForm = {
  title: '',
  description: '',
  severity: 'Medium',
  priority: 'Medium',
  status: 'Open',
  category: 'General'
}

function App() {
  const [bugs, setBugs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [priorityFilter, setPriorityFilter] = useState('All')
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)

  const fetchBugs = async () => {
    try {
      setError('')
      const response = await axios.get(API)
      setBugs(response.data.data || [])
    } catch {
      setError('Could not load bugs. Check that your backend is running.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchBugs()
  }, [])

  const stats = useMemo(() => ({
    total: bugs.length,
    open: bugs.filter(b => b.status === 'Open').length,
    progress: bugs.filter(b => b.status === 'In Progress').length,
    resolved: bugs.filter(b => b.status === 'Resolved').length
  }), [bugs])

  const filteredBugs = bugs.filter(bug => {
    const matchesSearch =
      bug.title.toLowerCase().includes(search.toLowerCase()) ||
      bug.description.toLowerCase().includes(search.toLowerCase())

    const matchesStatus =
      statusFilter === 'All' || bug.status === statusFilter

    const matchesPriority =
      priorityFilter === 'All' || bug.priority === priorityFilter

    return matchesSearch && matchesStatus && matchesPriority
  })

  const openCreateForm = () => {
    setEditingId(null)
    setForm(emptyForm)
    setShowForm(true)
  }

  const openEditForm = bug => {
    setEditingId(bug._id)
    setForm({
      title: bug.title,
      description: bug.description,
      severity: bug.severity,
      priority: bug.priority,
      status: bug.status,
      category: bug.category || 'General'
    })
    setShowForm(true)
  }

  const handleSubmit = async e => {
    e.preventDefault()
    setSaving(true)
    setError('')

    try {
      if (editingId) {
        await axios.put(`${API}/${editingId}`, form)
      } else {
        await axios.post(API, form)
      }

      setShowForm(false)
      setForm(emptyForm)
      setEditingId(null)
      await fetchBugs()
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to save bug.')
    } finally {
      setSaving(false)
    }
  }

  const deleteBug = async id => {
    if (!window.confirm('Are you sure you want to delete this bug?')) return

    try {
      await axios.delete(`${API}/${id}`)
      await fetchBugs()
    } catch {
      setError('Unable to delete this bug.')
    }
  }

  const updateStatus = async (bug, status) => {
    try {
      await axios.put(`${API}/${bug._id}`, { status })
      await fetchBugs()
    } catch {
      setError('Unable to update bug status.')
    }
  }

  const formatDate = date =>
    new Date(date).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    })

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon"><Bug size={23} /></div>
          <span>Dev<span className="brand-accent">Track</span></span>
        </div>

        <div className="nav-label">WORKSPACE</div>
        <button className="nav-item active">
          <LayoutDashboard size={18} /> Dashboard
        </button>
        <button className="nav-item" onClick={openCreateForm}>
          <Plus size={18} /> Create Bug
        </button>

        <div className="sidebar-bottom">
          <div className="sidebar-note">
            <Code2 size={18} />
            <span>Bug tracking made simple.</span>
          </div>
          <p>DevTrack · Bug Management</p>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <div className="breadcrumb">Workspace / Dashboard</div>
            <h1>Bug Dashboard</h1>
            <p className="page-subtitle">
              Track, manage and resolve your software issues.
            </p>
          </div>
          <button className="primary-btn" onClick={openCreateForm}>
            <Plus size={18} /> Report a Bug
          </button>
        </header>

        {error && (
          <div className="error-banner">
            <AlertCircle size={18} /> {error}
            <button onClick={() => setError('')}><X size={17} /></button>
          </div>
        )}

        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-top">
              <span>Total Bugs</span><Bug size={19} />
            </div>
            <strong>{stats.total}</strong>
            <small>All reported issues</small>
          </div>
          <div className="stat-card">
            <div className="stat-top">
              <span>Open</span><CircleDot size={19} />
            </div>
            <strong>{stats.open}</strong>
            <small>Awaiting attention</small>
          </div>
          <div className="stat-card">
            <div className="stat-top">
              <span>In Progress</span><Clock3 size={19} />
            </div>
            <strong>{stats.progress}</strong>
            <small>Currently being worked on</small>
          </div>
          <div className="stat-card">
            <div className="stat-top">
              <span>Resolved</span><CheckCircle2 size={19} />
            </div>
            <strong>{stats.resolved}</strong>
            <small>Successfully completed</small>
          </div>
        </section>

        <section className="bugs-panel">
          <div className="panel-heading">
            <div>
              <h2>All Issues</h2>
              <p>Manage and monitor reported bugs.</p>
            </div>
            <button className="refresh-btn" onClick={fetchBugs}>
              <RefreshCw size={16} /> Refresh
            </button>
          </div>

          <div className="filters">
            <div className="search-box">
              <Search size={17} />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search bugs..."
              />
            </div>
            <div className="filter-select">
              <Filter size={16} />
              <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
                <option value="All">All statuses</option>
                <option value="Open">Open</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
              </select>
            </div>
            <select
              className="filter-select priority-filter"
              value={priorityFilter}
              onChange={e => setPriorityFilter(e.target.value)}
            >
              <option value="All">All priorities</option>
              <option value="High">High priority</option>
              <option value="Medium">Medium priority</option>
              <option value="Low">Low priority</option>
            </select>
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>ISSUE</th>
                  <th>SEVERITY</th>
                  <th>PRIORITY</th>
                  <th>STATUS</th>
                  <th>CREATED</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan="6" className="empty-state">Loading issues...</td></tr>
                ) : filteredBugs.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="empty-state">
                      <Bug size={30} />
                      <strong>No bugs found</strong>
                      <span>Report a bug to get started.</span>
                    </td>
                  </tr>
                ) : filteredBugs.map(bug => (
                  <tr key={bug._id}>
                    <td>
                      <div className="issue-title">{bug.title}</div>
                      <div className="issue-description">{bug.category || 'General'} · {bug.description}</div>
                    </td>
                    <td><span className={`badge ${bug.severity.toLowerCase()}`}>{bug.severity}</span></td>
                    <td><span className={`badge ${bug.priority.toLowerCase()}`}>{bug.priority}</span></td>
                    <td>
                      <select
                        className={`status-select ${bug.status.toLowerCase().replace(' ', '-')}`}
                        value={bug.status}
                        onChange={e => updateStatus(bug, e.target.value)}
                      >
                        <option>Open</option>
                        <option>In Progress</option>
                        <option>Resolved</option>
                      </select>
                    </td>
                    <td className="date-cell">{formatDate(bug.createdAt)}</td>
                    <td>
                      <div className="action-buttons">
                        <button title="Edit bug" onClick={() => openEditForm(bug)}>
                          <Pencil size={16} />
                        </button>
                        <button title="Delete bug" className="delete-btn" onClick={() => deleteBug(bug._id)}>
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="table-footer">
            Showing {filteredBugs.length} of {bugs.length} issues
          </div>
        </section>
      </main>

      {showForm && (
        <div className="modal-backdrop" onClick={() => setShowForm(false)}>
          <div className="bug-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-heading">
              <div>
                <h2>{editingId ? 'Update Bug' : 'Report a New Bug'}</h2>
                <p>Enter the details of the issue below.</p>
              </div>
              <button className="close-btn" onClick={() => setShowForm(false)}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <label>Bug title *</label>
              <input
                required minLength="3"
                placeholder="e.g. Login button not responding"
                value={form.title}
                onChange={e => setForm({ ...form, title: e.target.value })}
              />

              <label>Description *</label>
              <textarea
                required rows="4"
                placeholder="Describe the issue and steps to reproduce..."
                value={form.description}
                onChange={e => setForm({ ...form, description: e.target.value })}
              />

              <label>Category</label>
              <input
                placeholder="e.g. UI, Authentication, API"
                value={form.category}
                onChange={e => setForm({ ...form, category: e.target.value })}
              />

              <div className="form-row">
                <div>
                  <label>Severity</label>
                  <select value={form.severity} onChange={e => setForm({ ...form, severity: e.target.value })}>
                    <option>Low</option><option>Medium</option><option>High</option>
                  </select>
                </div>
                <div>
                  <label>Priority</label>
                  <select value={form.priority} onChange={e => setForm({ ...form, priority: e.target.value })}>
                    <option>Low</option><option>Medium</option><option>High</option>
                  </select>
                </div>
              </div>

              {editingId && (
                <>
                  <label>Status</label>
                  <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
                    <option>Open</option><option>In Progress</option><option>Resolved</option>
                  </select>
                </>
              )}

              <div className="modal-actions">
                <button type="button" className="cancel-btn" onClick={() => setShowForm(false)}>
                  Cancel
                </button>
                <button type="submit" className="primary-btn" disabled={saving}>
                  {saving ? 'Saving...' : editingId ? 'Save Changes' : 'Create Bug'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
