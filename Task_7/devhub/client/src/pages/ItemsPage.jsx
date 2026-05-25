import { useState } from 'react';
import { Plus, Search, Filter, Trash2, Edit2, Package, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useItems, useCreateItem, useUpdateItem, useDeleteItem } from '../hooks/useItems.js';
import { itemSchema } from '../validations/schemas.js';
import Modal from '../components/common/Modal.jsx';
import Badge, { StatusBadge, PriorityBadge } from '../components/common/Badge.jsx';
import EmptyState from '../components/common/EmptyState.jsx';
import { SkeletonTable } from '../components/common/Skeletons.jsx';
import LoadingSpinner from '../components/common/LoadingSpinner.jsx';

const CATEGORIES = ['general','work','personal','research','project'];
const PRIORITIES = ['low','medium','high'];
const STATUSES = ['active','archived','completed'];

const ItemForm = ({ defaultValues, onSubmit, isLoading, onCancel }) => {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(itemSchema),
    defaultValues: defaultValues || { title:'', description:'', category:'general', priority:'medium', status:'active', tags:'' }
  });
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label className="block text-xs font-medium text-dark-400 mb-1.5">Title *</label>
        <input {...register('title')} className={`input-base ${errors.title?'border-red-500/70':''}`} placeholder="Item title" />
        {errors.title && <p className="text-red-400 text-xs mt-1">{errors.title.message}</p>}
      </div>
      <div>
        <label className="block text-xs font-medium text-dark-400 mb-1.5">Description</label>
        <textarea {...register('description')} rows={3} className="input-base resize-none" placeholder="Optional description..." />
      </div>
      <div className="grid grid-cols-3 gap-3">
        <div>
          <label className="block text-xs font-medium text-dark-400 mb-1.5">Category</label>
          <select {...register('category')} className="input-base">
            {CATEGORIES.map(c => <option key={c} value={c} className="bg-dark-800 capitalize">{c}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-dark-400 mb-1.5">Priority</label>
          <select {...register('priority')} className="input-base">
            {PRIORITIES.map(p => <option key={p} value={p} className="bg-dark-800 capitalize">{p}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-dark-400 mb-1.5">Status</label>
          <select {...register('status')} className="input-base">
            {STATUSES.map(s => <option key={s} value={s} className="bg-dark-800 capitalize">{s}</option>)}
          </select>
        </div>
      </div>
      <div>
        <label className="block text-xs font-medium text-dark-400 mb-1.5">Tags (comma separated)</label>
        <input {...register('tags')} className="input-base" placeholder="react, nodejs, api..." />
      </div>
      <div className="flex gap-3 pt-1">
        <button type="submit" disabled={isLoading} className="btn-primary flex-1 justify-center">
          {isLoading ? <><LoadingSpinner size="sm" /> Saving...</> : 'Save Item'}
        </button>
        <button type="button" onClick={onCancel} className="btn-secondary">Cancel</button>
      </div>
    </form>
  );
};

const ItemsPage = () => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [filterPriority, setFilterPriority] = useState('');
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const params = { page, limit: 10, search: search || undefined, category: filterCategory || undefined, status: filterStatus || undefined, priority: filterPriority || undefined };
  const { data, isLoading } = useItems(params);
  const createMutation = useCreateItem();
  const updateMutation = useUpdateItem();
  const deleteMutation = useDeleteItem();

  const items = data?.data || [];
  const pagination = data?.pagination || {};

  const handleCreate = (formData) => {
    const tags = formData.tags ? formData.tags.split(',').map(t => t.trim()).filter(Boolean) : [];
    createMutation.mutate({ ...formData, tags }, { onSuccess: () => setIsCreateOpen(false) });
  };

  const handleUpdate = (formData) => {
    const tags = formData.tags ? formData.tags.split(',').map(t => t.trim()).filter(Boolean) : [];
    updateMutation.mutate({ id: editItem._id, data: { ...formData, tags } }, { onSuccess: () => setEditItem(null) });
  };

  const handleDelete = () => {
    deleteMutation.mutate(deleteId, { onSuccess: () => setDeleteId(null) });
  };

  const clearFilters = () => { setFilterCategory(''); setFilterStatus(''); setFilterPriority(''); setSearch(''); setPage(1); };
  const hasFilters = filterCategory || filterStatus || filterPriority || search;

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-dark-100">My Items</h2>
          <p className="text-sm text-dark-500">{pagination.total || 0} total items</p>
        </div>
        <button onClick={() => setIsCreateOpen(true)} className="btn-primary"><Plus size={16} /> New Item</button>
      </div>

      {/* Filters */}
      <div className="glass-card p-4 flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-48">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-dark-500" />
          <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} className="input-base pl-9 py-2" placeholder="Search items..." />
        </div>
        <select value={filterCategory} onChange={e => { setFilterCategory(e.target.value); setPage(1); }} className="input-base w-auto py-2">
          <option value="">All Categories</option>
          {CATEGORIES.map(c => <option key={c} value={c} className="bg-dark-800 capitalize">{c}</option>)}
        </select>
        <select value={filterStatus} onChange={e => { setFilterStatus(e.target.value); setPage(1); }} className="input-base w-auto py-2">
          <option value="">All Statuses</option>
          {STATUSES.map(s => <option key={s} value={s} className="bg-dark-800 capitalize">{s}</option>)}
        </select>
        <select value={filterPriority} onChange={e => { setFilterPriority(e.target.value); setPage(1); }} className="input-base w-auto py-2">
          <option value="">All Priorities</option>
          {PRIORITIES.map(p => <option key={p} value={p} className="bg-dark-800 capitalize">{p}</option>)}
        </select>
        {hasFilters && (
          <button onClick={clearFilters} className="btn-secondary py-2 text-xs"><X size={13} /> Clear</button>
        )}
      </div>

      {/* Table */}
      {isLoading ? <SkeletonTable rows={6} /> : items.length === 0 ? (
        <div className="glass-card">
          <EmptyState icon={Package} title={hasFilters ? 'No matching items' : 'No items yet'} description={hasFilters ? 'Try adjusting your filters' : 'Create your first item'} action={<button onClick={() => setIsCreateOpen(true)} className="btn-primary"><Plus size={14} /> Create Item</button>} />
        </div>
      ) : (
        <div className="glass-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-dark-700/50">
                  <th className="text-left p-4 text-xs font-medium text-dark-500 uppercase tracking-wider">Title</th>
                  <th className="text-left p-4 text-xs font-medium text-dark-500 uppercase tracking-wider hidden md:table-cell">Category</th>
                  <th className="text-left p-4 text-xs font-medium text-dark-500 uppercase tracking-wider">Priority</th>
                  <th className="text-left p-4 text-xs font-medium text-dark-500 uppercase tracking-wider">Status</th>
                  <th className="text-left p-4 text-xs font-medium text-dark-500 uppercase tracking-wider hidden lg:table-cell">Tags</th>
                  <th className="text-right p-4 text-xs font-medium text-dark-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-dark-700/30">
                {items.map(item => (
                  <tr key={item._id} className="hover:bg-dark-800/30 transition-colors">
                    <td className="p-4">
                      <p className="font-medium text-dark-200 truncate max-w-xs">{item.title}</p>
                      {item.description && <p className="text-xs text-dark-500 truncate max-w-xs">{item.description}</p>}
                    </td>
                    <td className="p-4 hidden md:table-cell"><span className="text-dark-400 capitalize text-xs">{item.category}</span></td>
                    <td className="p-4"><PriorityBadge priority={item.priority} /></td>
                    <td className="p-4"><StatusBadge status={item.status} /></td>
                    <td className="p-4 hidden lg:table-cell">
                      <div className="flex flex-wrap gap-1">
                        {item.tags?.slice(0,3).map(tag => <Badge key={tag} variant="default" className="text-xs">{tag}</Badge>)}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center justify-end gap-1">
                        <button onClick={() => setEditItem({ ...item, tags: item.tags?.join(', ') || '' })} className="p-1.5 rounded-lg hover:bg-dark-700 text-dark-500 hover:text-brand-400 transition-colors"><Edit2 size={14} /></button>
                        <button onClick={() => setDeleteId(item._id)} className="p-1.5 rounded-lg hover:bg-red-500/10 text-dark-500 hover:text-red-400 transition-colors"><Trash2 size={14} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* Pagination */}
          {pagination.pages > 1 && (
            <div className="flex items-center justify-between px-4 py-3 border-t border-dark-700/50">
              <p className="text-xs text-dark-500">Page {pagination.page} of {pagination.pages} · {pagination.total} items</p>
              <div className="flex gap-2">
                <button onClick={() => setPage(p => Math.max(1, p-1))} disabled={page === 1} className="btn-secondary py-1.5 px-2.5 disabled:opacity-40"><ChevronLeft size={14} /></button>
                <button onClick={() => setPage(p => Math.min(pagination.pages, p+1))} disabled={page === pagination.pages} className="btn-secondary py-1.5 px-2.5 disabled:opacity-40"><ChevronRight size={14} /></button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Create Modal */}
      <Modal isOpen={isCreateOpen} onClose={() => setIsCreateOpen(false)} title="Create New Item">
        <ItemForm onSubmit={handleCreate} isLoading={createMutation.isPending} onCancel={() => setIsCreateOpen(false)} />
      </Modal>

      {/* Edit Modal */}
      <Modal isOpen={!!editItem} onClose={() => setEditItem(null)} title="Edit Item">
        {editItem && <ItemForm defaultValues={editItem} onSubmit={handleUpdate} isLoading={updateMutation.isPending} onCancel={() => setEditItem(null)} />}
      </Modal>

      {/* Delete Confirm Modal */}
      <Modal isOpen={!!deleteId} onClose={() => setDeleteId(null)} title="Delete Item" size="sm">
        <p className="text-dark-400 text-sm mb-5">Are you sure you want to delete this item? This action cannot be undone.</p>
        <div className="flex gap-3">
          <button onClick={handleDelete} disabled={deleteMutation.isPending} className="btn-danger flex-1 justify-center">
            {deleteMutation.isPending ? <LoadingSpinner size="sm" /> : <Trash2 size={14} />} Delete
          </button>
          <button onClick={() => setDeleteId(null)} className="btn-secondary">Cancel</button>
        </div>
      </Modal>
    </div>
  );
};

export default ItemsPage;
