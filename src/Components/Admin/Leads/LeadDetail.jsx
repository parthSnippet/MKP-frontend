import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../hooks/useAuth';
import Button from '../Common/Button';
import LoadingSpinner from '../Common/LoadingSpinner';

const LeadDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { admin } = useAuth();
  const [lead, setLead] = useState(null);
  const [loading, setLoading] = useState(true);
  const [newNote, setNewNote] = useState('');
  const [addingNote, setAddingNote] = useState(false);

  useEffect(() => {
    fetchLead();
  }, [id]);

  const fetchLead = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(`/api/admin/leads/${id}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        const data = await response.json();
        setLead(data.data.lead);
      } else {
        navigate('/admin/leads');
      }
    } catch (error) {
      console.error('Failed to fetch lead:', error);
      navigate('/admin/leads');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (newStatus) => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(`/api/admin/leads/${id}/status`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ status: newStatus })
      });

      if (response.ok) {
        fetchLead();
      }
    } catch (error) {
      console.error('Failed to update status:', error);
    }
  };

  const handleAddNote = async (e) => {
    e.preventDefault();
    if (!newNote.trim()) return;

    try {
      setAddingNote(true);
      const token = localStorage.getItem('adminToken');
      const response = await fetch(`/api/admin/leads/${id}/notes`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ content: newNote })
      });

      if (response.ok) {
        setNewNote('');
        fetchLead();
      }
    } catch (error) {
      console.error('Failed to add note:', error);
    } finally {
      setAddingNote(false);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      'new': 'bg-green-100 text-green-800 border-green-200',
      'contacted': 'bg-blue-100 text-blue-800 border-blue-200',
      'qualified': 'bg-purple-100 text-purple-800 border-purple-200',
      'in_discussion': 'bg-yellow-100 text-yellow-800 border-yellow-200',
      'proposal_sent': 'bg-indigo-100 text-indigo-800 border-indigo-200',
      'closed_won': 'bg-green-100 text-green-800 border-green-200',
      'closed_lost': 'bg-red-100 text-red-800 border-red-200'
    };
    return colors[status] || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!lead) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Lead not found</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div className="flex items-center space-x-4">
          <Button
            variant="outline"
            onClick={() => navigate('/admin/leads')}
          >
            ← Back to Leads
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {lead.fullName || `${lead.firstName} ${lead.lastName || ''}`}
            </h1>
            <p className="text-gray-600">{lead.email}</p>
          </div>
        </div>
        <div className="flex space-x-2">
          <Button variant="success">
            Mark as Contacted
          </Button>
          <Button variant="primary">
            Edit Lead
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Contact Information</h2>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <dt className="text-sm font-medium text-gray-500">Full Name</dt>
                <dd className="mt-1 text-sm text-gray-900">
                  {lead.fullName || `${lead.firstName} ${lead.lastName || ''}`}
                </dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray-500">Email</dt>
                <dd className="mt-1 text-sm text-gray-900">
                  <a href={`mailto:${lead.email}`} className="text-blue-600 hover:text-blue-800">
                    {lead.email}
                  </a>
                </dd>
              </div>
              {lead.phone && (
                <div>
                  <dt className="text-sm font-medium text-gray-500">Phone</dt>
                  <dd className="mt-1 text-sm text-gray-900">
                    <a href={`tel:${lead.phone}`} className="text-blue-600 hover:text-blue-800">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
              )}
              {lead.companyName && (
                <div>
                  <dt className="text-sm font-medium text-gray-500">Company</dt>
                  <dd className="mt-1 text-sm text-gray-900">{lead.companyName}</dd>
                </div>
              )}
              <div>
                <dt className="text-sm font-medium text-gray-500">Service Interested</dt>
                <dd className="mt-1 text-sm text-gray-900">{lead.serviceInterested}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray-500">Created</dt>
                <dd className="mt-1 text-sm text-gray-900">
                  {new Date(lead.createdAt).toLocaleString()}
                </dd>
              </div>
            </dl>
          </div>

          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Project Details</h2>
            <div className="space-y-4">
              <div>
                <dt className="text-sm font-medium text-gray-500">Message</dt>
                <dd className="mt-1 text-sm text-gray-900 whitespace-pre-wrap">
                  {lead.message}
                </dd>
              </div>
              {lead.projectBudget && (
                <div>
                  <dt className="text-sm font-medium text-gray-500">Budget</dt>
                  <dd className="mt-1 text-sm text-gray-900">{lead.projectBudget}</dd>
                </div>
              )}
              {lead.projectTimeline && (
                <div>
                  <dt className="text-sm font-medium text-gray-500">Timeline</dt>
                  <dd className="mt-1 text-sm text-gray-900">{lead.projectTimeline}</dd>
                </div>
              )}
            </div>
          </div>

          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Internal Notes</h2>
            
            <form onSubmit={handleAddNote} className="mb-6">
              <textarea
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                placeholder="Add a note about this lead..."
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <div className="mt-2 flex justify-end">
                <Button 
                  type="submit" 
                  variant="primary"
                  loading={addingNote}
                  disabled={!newNote.trim()}
                >
                  Add Note
                </Button>
              </div>
            </form>

            <div className="space-y-4">
              {lead.notes?.length > 0 ? (
                lead.notes.map((note) => (
                  <div key={note._id} className="border-l-4 border-blue-200 pl-4 py-2">
                    <div className="flex justify-between items-start">
                      <p className="text-sm text-gray-900">{note.content}</p>
                      {note.isPrivate && (
                        <span className="ml-2 px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full">
                          Private
                        </span>
                      )}
                    </div>
                    <div className="mt-1 text-xs text-gray-500">
                      {note.addedBy?.firstName} {note.addedBy?.lastName} • {new Date(note.createdAt).toLocaleString()}
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-sm">No notes added yet.</p>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white shadow rounded-lg p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Lead Status</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Status
                </label>
                <select
                  value={lead.status}
                  onChange={(e) => handleStatusChange(e.target.value)}
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${getStatusColor(lead.status)}`}
                >
                  <option value="new">New</option>
                  <option value="contacted">Contacted</option>
                  <option value="qualified">Qualified</option>
                  <option value="in_discussion">In Discussion</option>
                  <option value="proposal_sent">Proposal Sent</option>
                  <option value="closed_won">Closed Won</option>
                  <option value="closed_lost">Closed Lost</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Priority
                </label>
                <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                  lead.priority === 'urgent' ? 'bg-red-100 text-red-800' :
                  lead.priority === 'high' ? 'bg-orange-100 text-orange-800' :
                  lead.priority === 'medium' ? 'bg-blue-100 text-blue-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {lead.priority}
                </span>
              </div>

              {lead.assignedTo && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Assigned To
                  </label>
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-2">
                      <span className="text-blue-600 font-medium text-sm">
                        {lead.assignedTo.firstName?.charAt(0)}{lead.assignedTo.lastName?.charAt(0)}
                      </span>
                    </div>
                    <span className="text-sm text-gray-900">
                      {lead.assignedTo.firstName} {lead.assignedTo.lastName}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="bg-white shadow rounded-lg p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <Button variant="primary" className="w-full">
                Send Email
              </Button>
              <Button variant="success" className="w-full">
                Mark as Contacted
              </Button>
              <Button variant="warning" className="w-full">
                Schedule Follow-up
              </Button>
              <Button variant="danger" className="w-full">
                Delete Lead
              </Button>
            </div>
          </div>

          {lead.leadScore !== undefined && (
            <div className="bg-white shadow rounded-lg p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Lead Score</h3>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">
                  {lead.leadScore}%
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full" 
                    style={{ width: `${lead.leadScore}%` }}
                  ></div>
                </div>
                <p className="text-sm text-gray-500 mt-2">
                  Based on qualification criteria
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LeadDetail;