/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { CustomList, ConcertLog, Follow } from '../types';
import { Layers, Plus, Trash2, Heart, Award, Users, Share2, Compass, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { formatDate } from '../utils';

interface UserListsProps {
  lists: CustomList[];
  concerts: ConcertLog[];
  onSaveList: (list: CustomList) => void;
  onDeleteList: (id: string) => void;
  onSelectConcert: (concert: ConcertLog) => void;
  onNavigate: (tab: string) => void;
  currentUserId: string;
}

export default function UserLists({
  lists,
  concerts,
  onSaveList,
  onDeleteList,
  onSelectConcert,
  onNavigate,
  currentUserId
}: UserListsProps) {
  const [newListTitle, setNewListTitle] = useState('');
  const [newListDesc, setNewListDesc] = useState('');
  const [selectedConcertIdsForList, setSelectedConcertIdsForList] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [copiedListId, setCopiedListId] = useState<string | null>(null);

  const handleCreateList = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newListTitle.trim()) {
      setError('Veuillez fournir un titre de liste.');
      return;
    }
    setError(null);

    const playlist: CustomList = {
      id: `list_${Date.now()}`,
      userId: currentUserId || 'guest',
      userDisplayName: 'Moi',
      title: newListTitle.trim(),
      description: newListDesc.trim() || undefined,
      concertIds: selectedConcertIdsForList,
      createdAt: new Date().toISOString()
    };

    onSaveList(playlist);
    setNewListTitle('');
    setNewListDesc('');
    setSelectedConcertIdsForList([]);
  };

  const toggleConcertSelectionForNewList = (id: string) => {
    if (selectedConcertIdsForList.includes(id)) {
      setSelectedConcertIdsForList(selectedConcertIdsForList.filter((cid) => cid !== id));
    } else {
      setSelectedConcertIdsForList([...selectedConcertIdsForList, id]);
    }
  };

  const handleShareList = (listId: string) => {
    setCopiedListId(listId);
    setTimeout(() => {
      setCopiedListId(null);
    }, 2050);
  };

  // Mock compared friends stats for tabular comparison
  const mockSocialComparison = [
    { name: 'Moi (Vous)', countConcerts: concerts.length, countArtists: new Set(concerts.map(c => c.artistName)).size, ratingAvg: '4.8', color: 'text-purple-400 font-bold' },
    { name: 'Sarah L.', countConcerts: 38, countArtists: 29, ratingAvg: '4.5', color: 'text-slate-300' },
    { name: 'Lucas G.', countConcerts: 51, countArtists: 34, ratingAvg: '4.2', color: 'text-slate-300' },
    { name: 'Thomas M.', countConcerts: 21, countArtists: 15, ratingAvg: '4.9', color: 'text-slate-300' }
  ];

  return (
    <div className="space-y-6 pb-10">
      {/* Headings */}
      <div>
        <h1 className="text-3xl font-black tracking-tight text-slate-100 uppercase flex items-center gap-2">
          <Layers className="w-8 h-8 text-purple-500" />
          <span>Listes personalisées</span>
        </h1>
        <p className="text-slate-400 text-sm mt-1">
          Organisez vos concerts sous forme de thèmes : "Mes meilleurs concerts", "Festivals 2026", "Artistes à voir absolument".
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Creating Custom Lists Form */}
        <div className="bg-slate-950/80 border border-slate-900 p-6 rounded-2xl space-y-4">
          <div className="border-b border-slate-900 pb-3 mb-2 flex items-center gap-1.5">
            <Plus className="w-4.5 h-4.5 text-purple-400" />
            <h3 className="font-extrabold text-sm uppercase text-slate-300 tracking-wider">Créer une liste</h3>
          </div>

          <form onSubmit={handleCreateList} className="space-y-4 text-xs">
            {error && <div className="text-red-400 font-semibold">{error}</div>}

            <div>
              <label className="block uppercase text-slate-500 font-bold mb-1.5 ml-1">Titre de la Collection *</label>
              <input
                type="text"
                placeholder="Ex. "
                value={newListTitle}
                onChange={(e) => setNewListTitle(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2.5 text-slate-205 focus:outline-none"
              />
            </div>

            <div>
              <label className="block uppercase text-slate-500 font-bold mb-1.5 ml-1">Description</label>
              <textarea
                placeholder="Ex. "
                value={newListDesc}
                onChange={(e) => setNewListDesc(e.target.value)}
                rows={3}
                className="w-full bg-slate-900 border border-slate-805 rounded-xl px-3 py-2.5 text-slate-205 focus:outline-none"
              />
            </div>

            {/* Concert Selection List */}
            <div>
              <label className="block uppercase text-slate-500 font-bold mb-2 ml-1">Inclure des concerts ({selectedConcertIdsForList.length})</label>
              {concerts.length === 0 ? (
                <p className="text-slate-650 italic">Aucun concert à inclure. Veuillez en ajouter d'abord.</p>
              ) : (
                <div className="space-y-1.5 max-h-32 overflow-y-auto bg-slate-900/45 p-2 rounded-xl border border-slate-900">
                  {concerts.map((c) => {
                    const active = selectedConcertIdsForList.includes(c.id);
                    return (
                      <button
                        type="button"
                        key={c.id}
                        onClick={() => toggleConcertSelectionForNewList(c.id)}
                        className={`w-full text-left p-1.5 px-2.5 rounded-lg border text-[11px] font-semibold transition truncate block capitalize ${
                          active
                            ? 'bg-purple-650/10 border-purple-500/25 text-purple-300'
                            : 'bg-transparent border-transparent text-slate-400 hover:bg-slate-900/60'
                        }`}
                      >
                        {active ? '✓ ' : '+ '} {c.artistName} • {c.venue}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl transition cursor-pointer"
            >
              Enregistrer la Collection
            </button>
          </form>
        </div>

        {/* Custom Lists view directory */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-950/80 border border-slate-900 p-6 rounded-2xl">
            <h3 className="font-extrabold text-sm uppercase text-slate-400 tracking-wider mb-5">
              Mes Collections personnalisées ({lists.length})
            </h3>

            {lists.length === 0 ? (
              <div className="text-center py-10 opacity-70">
                <Layers className="w-10 h-10 text-slate-705 mx-auto mb-2" />
                <p className="text-sm text-slate-500 font-medium">Vous n'avez créé aucune collection de live.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {lists.map((list) => (
                  <div
                    key={list.id}
                    className="p-5 rounded-2xl bg-slate-900/40 border border-slate-805 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <h4 className="text-base font-extrabold text-slate-200 uppercase tracking-tight">{list.title}</h4>
                      {list.description && <p className="text-xs text-slate-400 font-medium italic">"{list.description}"</p>}
                      <div className="text-[10px] text-slate-500 font-mono font-bold">
                        CONTENANT : {list.concertIds.length} EVENEMENT{list.concertIds.length > 1 ? 'S' : ''} • {formatDate(list.createdAt)}
                      </div>

                      {/* Displaying mini chips of items in this list */}
                      {list.concertIds.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-3">
                          {list.concertIds.map((cid) => {
                            const found = concerts.find((c) => c.id === cid);
                            if (!found) return null;
                            return (
                              <span
                                key={cid}
                                onClick={() => onSelectConcert(found)}
                                className="px-2 py-0.5 rounded bg-slate-950 border border-slate-850 hover:border-purple-600/30 text-[10px] text-slate-450 font-bold font-mono cursor-pointer transition select-none"
                              >
                                {found.artistName}
                              </span>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    <div className="flex sm:flex-col items-center sm:items-end gap-2.5 shrink-0 pt-2 sm:pt-0">
                      <button
                        onClick={() => handleShareList(list.id)}
                        className="px-3 py-1.5 bg-slate-900 border border-slate-800 text-slate-400 hover:text-white rounded-lg text-[10px] font-bold tracking-wider uppercase transition flex items-center gap-1.5 cursor-pointer"
                      >
                        {copiedListId === list.id ? (
                          <>
                            <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                            <span>Lien Copié !</span>
                          </>
                        ) : (
                          <>
                            <Share2 className="w-3.5 h-3.5" />
                            <span>Partager</span>
                          </>
                        )}
                      </button>

                      <button
                        onClick={() => onDeleteList(list.id)}
                        className="p-2 bg-red-950/15 border border-red-500/10 hover:border-red-500/25 rounded-lg text-red-400 hover:bg-red-950/30 transition cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Friends Comparative Table Dashboard */}
          <div className="bg-slate-950 border border-slate-900 p-6 rounded-2xl">
            <div className="border-b border-slate-900 pb-4 mb-5 flex items-center gap-2">
              <Users className="w-5 h-5 text-purple-400" />
              <div className="space-y-0.5">
                <h3 className="text-sm font-extrabold uppercase text-slate-300 tracking-wider">Statistiques comparatives</h3>
                <p className="text-[10px] text-slate-500">Comparez instantanément votre assiduité aux spectacles live par rapport à vos amis suivis.</p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-medium border-collapse">
                <thead>
                  <tr className="border-b border-slate-900 text-slate-500 uppercase tracking-widest text-[9px] font-black pb-3">
                    <th className="py-2.5">Ami Suivi</th>
                    <th className="py-2.5">Concerts</th>
                    <th className="py-2.5">Artistes</th>
                    <th className="py-2.5">Note Moyenne</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-900/60 font-mono text-slate-400">
                  {mockSocialComparison.map((comp, idx) => (
                    <tr key={idx} className="hover:bg-slate-900/10">
                      <td className={`py-3 ${comp.color}`}>{comp.name}</td>
                      <td className="py-3 font-bold text-slate-300">{comp.countConcerts} vus</td>
                      <td className="py-3 font-bold text-slate-300">{comp.countArtists} unique</td>
                      <td className="py-3 text-yellow-405 font-black">★ {comp.ratingAvg}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
