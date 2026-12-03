import React from 'react';
import { Database, ShieldCheck, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const FirebaseGuideContent: React.FC = () => {
  const { language } = useApp();

  const collections = [
    { name: 'users', desc: 'Profils clients & rôle RBAC (lecture limitée au propriétaire et aux administrateurs)' },
    { name: 'services', desc: 'Catalogue des 8 prestations événementielles et options' },
    { name: 'packages', desc: 'Formules Basic, Premium, Luxury et tarifs indicatifs' },
    { name: 'bookings', desc: 'Demandes de réservation avec statut, customerId et suivi' },
    { name: 'messages', desc: 'Messages du formulaire de contact et suivi des réponses' },
    { name: 'gallery', desc: 'Photographies classées par catégorie + métadonnées' },
    { name: 'testimonials', desc: 'Avis clients vérifiés ou exemples de démonstration' },
    { name: 'settings', desc: 'Coordonnées publiques de l’agence à Casablanca' },
  ];

  return (
    <div className="space-y-6 text-sm text-[#1C1C1C]">
      <div className="p-4 bg-[#F7F6F3] border border-[#101010]/10 rounded-lg">
        <p className="font-semibold text-[#101010] mb-1">
          {language === 'en'
            ? 'Current State: Local Demonstration Mode'
            : language === 'ar'
            ? 'الحالة الحالية: وضع العرض التجريبي المحلي'
            : 'État actuel : Mode Démonstration Local'}
        </p>
        <p className="text-[#1C1C1C]/80 leading-relaxed">
          {language === 'en'
            ? 'Firebase setup was declined or not yet configured. Data created in this session is saved strictly in your browser localStorage and is not synced to Cloud Firestore.'
            : language === 'ar'
            ? 'لم يتم تفعيل Firebase بعد. يتم حفظ البيانات مؤقتاً في المتصفح (localStorage) فقط ولا يتم إرسالها إلى قاعدة بيانات سحابية.'
            : 'La configuration Firebase n’a pas encore été activée. Les réservations, comptes et modifications sont stockés uniquement dans votre navigateur (localStorage) et ne sont pas enregistrés sur un serveur distant.'}
        </p>
      </div>

      <div>
        <h4 className="font-serif text-xl font-semibold text-[#101010] mb-3 flex items-center gap-2">
          <Database className="w-5 h-5 text-[#C9A45C]" />
          <span>
            {language === 'en'
              ? 'Recommended Firestore Collections'
              : language === 'ar'
              ? 'مجموعات Firestore المقترحة'
              : 'Architecture Cloud Firestore recommandée'}
          </span>
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {collections.map((c) => (
            <div key={c.name} className="p-3 border border-[#101010]/10 rounded-md bg-white">
              <span className="font-mono text-xs font-semibold text-[#C9A45C]">{c.name}</span>
              <p className="text-xs text-[#1C1C1C]/75 mt-1">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h4 className="font-serif text-xl font-semibold text-[#101010] mb-2 flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-[#C9A45C]" />
          <span>
            {language === 'en'
              ? 'Steps to Connect Production Firebase'
              : language === 'ar'
              ? 'خطوات ربط مشروع Firebase الفعلي'
              : 'Étapes pour connecter votre projet Firebase'}
          </span>
        </h4>
        <ol className="list-decimal list-inside space-y-2 text-[#1C1C1C]/85 leading-relaxed">
          <li>
            Créez un projet dans la console Firebase et activez <strong>Firebase Authentication</strong> (Google / E-mail) ainsi que <strong>Cloud Firestore</strong> et <strong>Firebase Storage</strong>.
          </li>
          <li>
            Ajoutez les clés publiques Firebase Web SDK via variables d’environnement Vite (<code className="font-mono text-xs bg-[#F7F6F3] px-1.5 py-0.5 rounded">VITE_FIREBASE_*</code>) sans jamais exposer de clé privée Admin SDK côté client.
          </li>
          <li>
            Déployez des règles <code className="font-mono text-xs bg-[#F7F6F3] px-1.5 py-0.5 rounded">firestore.rules</code> strictes vérifiant <code className="font-mono text-xs bg-[#F7F6F3] px-1.5 py-0.5 rounded">request.auth.uid == resource.data.customerId</code> pour les clients et un document de rôle serveur <code className="font-mono text-xs bg-[#F7F6F3] px-1.5 py-0.5 rounded">admins/$(request.auth.uid)</code> pour l’administration.
          </li>
        </ol>
      </div>
    </div>
  );
};

export const FirebaseGuideModal: React.FC = () => {
  const { firebaseGuideOpen, setFirebaseGuideOpen, t } = useApp();

  if (!firebaseGuideOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="firebase-guide-title"
    >
      <div className="bg-white border border-[#101010]/15 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 md:p-8 shadow-2xl">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#101010]/10 mb-6">
          <div>
            <p className="text-xs font-medium text-[#C9A45C] mb-1">{t.demoBanner.label}</p>
            <h3 id="firebase-guide-title" className="font-serif text-2xl font-semibold text-[#101010]">
              Configuration Firebase &amp; Sécurité Firestore
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setFirebaseGuideOpen(false)}
            className="p-2 rounded-lg text-[#1C1C1C]/70 hover:text-[#101010] hover:bg-[#F7F6F3] transition-colors"
            aria-label="Fermer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <FirebaseGuideContent />

        <div className="mt-6 pt-4 border-t border-[#101010]/10 flex justify-end">
          <button
            type="button"
            onClick={() => setFirebaseGuideOpen(false)}
            className="px-5 py-2.5 bg-[#101010] text-white text-sm font-medium rounded-lg hover:bg-[#1C1C1C] transition-colors"
          >
            {t.galleryPage.close}
          </button>
        </div>
      </div>
    </div>
  );
};
