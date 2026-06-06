import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { LogOut, Users, Clock, CheckCircle, XCircle, ChevronDown, ChevronUp, Filter } from "lucide-react";

interface Props {
  session: any;
  pendingAction?: string | null;
  pendingDemandeId?: string | null;
}

const AdminDashboard = ({ session, pendingAction, pendingDemandeId }: Props) => {
  const [demandes, setDemandes] = useState<any[]>([]);
  const [recharges, setRecharges] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [actionDone, setActionDone] = useState(false);
  const [filtreStatut, setFiltreStatut] = useState<string>("tous");
  const [rejectDialogId, setRejectDialogId] = useState<string | null>(null);
  const [rejectNote, setRejectNote] = useState("");

  const fetchData = async () => {
    setLoading(true);
    const { data: demandesData } = await supabase
      .from("demandes")
      .select("*")
      .order("created_at", { ascending: false });
    const { data: rechargesData } = await supabase
      .from("recharges")
      .select("*");
    setDemandes(demandesData || []);
    setRecharges(rechargesData || []);
    setLoading(false);
  };

  useEffect(() => { fetchData(); }, []);

  useEffect(() => {
    if (!pendingAction || !pendingDemandeId || actionDone || loading) return;
    const statut = pendingAction === "valider" ? "validee" : "rejetee";
    if (statut === "rejetee") {
      setRejectDialogId(pendingDemandeId);
    } else {
      updateStatut(pendingDemandeId, statut, "");
    }
    setActionDone(true);
  }, [pendingAction, pendingDemandeId, loading, actionDone]);

  const updateStatut = async (id: string, statut: string, note: string) => {
    const { error } = await supabase
      .from("demandes")
      .update({ statut })
      .eq("id", id);

    if (error) {
      toast.error("Erreur lors de la mise à jour");
      return;
    }

    const demande = demandes.find(d => d.id === id);
    if (demande?.contact_email) {
      await supabase.functions.invoke("send-notification", {
        body: {
          type: "decision",
          decision: statut,
          contactEmail: demande.contact_email,
          demandeId: id,
          rejectNote: note,
        },
      });
    }

    toast.success(`Statut mis à jour : ${statut}`);
    setRejectDialogId(null);
    setRejectNote("");
    fetchData();
  };

  const handleReject = (id: string) => {
    setRejectDialogId(id);
    setRejectNote("");
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast.success("Déconnecté");
  };

  const total = demandes.length;
  const enAttente = demandes.filter(d => d.statut === "en_attente").length;
  const validees = demandes.filter(d => d.statut === "validee").length;
  const rejetees = demandes.filter(d => d.statut === "rejetee").length;

  const demandesFiltrees = filtreStatut === "tous"
    ? demandes
    : demandes.filter(d => d.statut === filtreStatut);

  const statutBadge = (statut: string) => {
    const styles: Record<string, string> = {
      en_attente: "bg-yellow-100 text-yellow-800",
      validee: "bg-green-100 text-green-800",
      rejetee: "bg-red-100 text-red-800",
    };
    const labels: Record<string, string> = {
      en_attente: "En attente",
      validee: "Validée",
      rejetee: "Rejetée",
    };
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${styles[statut]}`}>
        {labels[statut]}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center shadow">
        <div>
          <h1 className="text-xl font-bold">Dashboard Admin</h1>
          <p className="text-blue-200 text-sm">{session.user.email}</p>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 bg-blue-700 hover:bg-blue-800 px-4 py-2 rounded-lg transition-colors text-sm"
        >
          <LogOut className="h-4 w-4" />
          Déconnexion
        </button>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Statistiques */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total demandes", value: total, icon: Users, color: "blue", filtre: "tous" },
            { label: "En attente", value: enAttente, icon: Clock, color: "yellow", filtre: "en_attente" },
            { label: "Validées", value: validees, icon: CheckCircle, color: "green", filtre: "validee" },
            { label: "Rejetées", value: rejetees, icon: XCircle, color: "red", filtre: "rejetee" },
          ].map(({ label, value, icon: Icon, color, filtre }) => (
            <div
              key={label}
              onClick={() => setFiltreStatut(filtre)}
              className={`bg-white rounded-xl shadow p-5 flex items-center gap-4 cursor-pointer transition-all hover:shadow-md ${
                filtreStatut === filtre ? "ring-2 ring-blue-400" : ""
              }`}
            >
              <div className={`bg-${color}-100 p-3 rounded-full`}>
                <Icon className={`h-5 w-5 text-${color}-600`} />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">{value}</p>
                <p className="text-xs text-gray-500">{label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Liste des demandes */}
        <div className="bg-white rounded-xl shadow overflow-hidden">
          <div className="px-6 py-4 border-b flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-800">
              {filtreStatut === "tous" ? "Toutes les demandes" :
               filtreStatut === "en_attente" ? "Demandes en attente" :
               filtreStatut === "validee" ? "Demandes validées" : "Demandes rejetées"}
              <span className="ml-2 text-sm font-normal text-gray-400">({demandesFiltrees.length})</span>
            </h2>
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-gray-400" />
              <select
                value={filtreStatut}
                onChange={(e) => setFiltreStatut(e.target.value)}
                className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="tous">Tous</option>
                <option value="en_attente">En attente</option>
                <option value="validee">Validées</option>
                <option value="rejetee">Rejetées</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div className="p-8 text-center text-gray-400">Chargement...</div>
          ) : demandesFiltrees.length === 0 ? (
            <div className="p-8 text-center text-gray-400">Aucune demande pour ce filtre</div>
          ) : (
            <div className="divide-y">
              {demandesFiltrees.map((demande) => (
                <div key={demande.id} className="px-6 py-4">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-medium text-gray-800">{demande.contact_email}</span>
                        {statutBadge(demande.statut)}
                        <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded text-xs">
                          {demande.type}
                        </span>
                      </div>
                      <span className="text-xs text-gray-400">
                        {new Date(demande.created_at).toLocaleString("fr-FR")} — {demande.contact_phone}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      {demande.statut === "en_attente" && (
                        <>
                          <button
                            onClick={() => updateStatut(demande.id, "validee", "")}
                            className="bg-green-500 hover:bg-green-600 text-white text-xs px-3 py-1.5 rounded-lg transition-colors"
                          >
                            ✅ Valider
                          </button>
                          <button
                            onClick={() => handleReject(demande.id)}
                            className="bg-red-500 hover:bg-red-600 text-white text-xs px-3 py-1.5 rounded-lg transition-colors"
                          >
                            ❌ Rejeter
                          </button>
                        </>
                      )}
                      <button
                        onClick={() => setExpanded(expanded === demande.id ? null : demande.id)}
                        className="bg-gray-100 hover:bg-gray-200 text-gray-600 text-xs px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1"
                      >
                        Détails
                        {expanded === demande.id ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
                      </button>
                    </div>
                  </div>

                  {/* Détail recharges */}
                  {expanded === demande.id && (
                    <div className="mt-4 bg-gray-50 rounded-lg p-4">
                      <p className="text-sm font-semibold text-gray-700 mb-3">Recharges associées :</p>
                      {recharges.filter(r => r.demande_id === demande.id).length === 0 ? (
                        <p className="text-sm text-gray-400">Aucune recharge associée</p>
                      ) : (
                        <div className="space-y-2">
                          {recharges
                            .filter(r => r.demande_id === demande.id)
                            .map((r) => (
                              <div key={r.id} className="bg-white border rounded-lg px-4 py-3 text-sm grid grid-cols-2 md:grid-cols-4 gap-2">
                                <div><span className="text-gray-400 text-xs">Type</span><p className="font-medium">{r.type_recharge}</p></div>
                                <div><span className="text-gray-400 text-xs">Valeur</span><p className="font-medium">{r.valeur}</p></div>
                                <div><span className="text-gray-400 text-xs">Code</span><p className="font-mono font-medium">{r.code}</p></div>
                                <div><span className="text-gray-400 text-xs">Date achat</span><p className="font-medium">{new Date(r.date_achat).toLocaleDateString("fr-FR")}</p></div>
                              </div>
                            ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Dialog note de rejet */}
      {rejectDialogId && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-md">
            <h3 className="text-lg font-bold text-gray-800 mb-2">❌ Rejeter la demande</h3>
            <p className="text-sm text-gray-500 mb-4">
              Ajoutez une note explicative qui sera envoyée au client par email.
            </p>
            <textarea
              value={rejectNote}
              onChange={(e) => setRejectNote(e.target.value)}
              placeholder="Ex : Code invalide, recharge déjà utilisée, informations incorrectes..."
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-red-400 resize-none h-28"
            />
            <div className="flex gap-3 mt-4">
              <button
                onClick={() => { setRejectDialogId(null); setRejectNote(""); }}
                className="flex-1 border border-gray-300 text-gray-600 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
              >
                Annuler
              </button>
              <button
                onClick={() => updateStatut(rejectDialogId, "rejetee", rejectNote)}
                className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                Confirmer le rejet
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
