import React from 'react';
import { usePharmacy } from '../context/PharmacyContext';

export const DashboardView: React.FC = () => {
  const { setActiveView, setActiveModal, validateSuggestion } = usePharmacy();

  // Top 5 products data from prompt HTML
  const topProducts = [
    {
      name: 'Paracétamol 500mg Comprimés',
      sales: '1 250 Ventes',
      price: '1 500 F',
      icon: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBINqvu0uL6VQsOUOHHjH5xTTtmkxpW45IfHifJLT_hhKn7wb11Nwh7MtBpoixvpd6l4AGMh5tJyUmQ6bpO8zBIEnM0-FueWyBiuBxSe7vGX8Dai3OyntY1YVJsFfnpIc-1os6Y12AhOESxGm7R5G0gFGqTlTSqAR_PBfdjtJcB32GTAmlUvTCJLMrVBNiHdkn9M8THhOH5xqw7LTp8CFuvaxJxd44x3-7rsThU7OsFrP6sEYCIt68BJ18cUpILzQweIHgFKsY8vOU'
    },
    {
      name: 'Amoxicilline 500mg Gélules',
      sales: '980 Ventes',
      price: '4 200 F',
      icon: 'https://lh3.googleusercontent.com/aida-public/AB6AXuArYP5jxWrGgmPyepyBzQoUbJrqMyeMmaWYYO44vSB-4aAqrgt_Wm_ngrMRJgARb3AHsiQkquO6AOOmEMlPAW6jLxt-FMSB-_e5H8a_H3VYoX77UbhG2GBFp40GyqJdqUMomBySR_PLgXv4EztFhAZnsbcL8BO1fYhN4NefE1XgjuLKPWWvIr8n9lprgVTaW7_f4jxzYYC9323bTtthf5rbDjaYTsITdKye2V6QAJajHPP1S2besCd3cz9vAPwujpMMqd7MR5fgqa4'
    },
    {
      name: 'Vitamine C 1000mg Effervescent',
      sales: '750 Ventes',
      price: '2 800 F',
      icon: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDgPfPkiIjjgtZ303CCQ1pPdxR1SShfTGj5TXB8gO6INxdadyguv8eOX822XW2O6xzc9XivFw9afwMD2XgzEyydGaKFR7JA41BzQGOiuXJRb72cDWi3_JGfsR6LV0J7PGnY858Xfk0-vpxqwOZdriiZlG0Min0guVDf5xv8yOG-FWSuQPa8i-6QNsvRnz_iv9foOyNWRGqfUVLUZR-VmiHTIdNpDqQf0YrpJLKXgOb72nlc3t-J0M0LcjvwYeorJGL8Ho36UzKyQNk'
    },
    {
      name: 'Ibuprofène 400mg Comprimés',
      sales: '620 Ventes',
      price: '2 400 F',
      icon: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCUyA4qo6J8jlUdzqkz5zDWIgzqLOcUZgvMrEsklxPWCn0YSGqDW2uglVu-ID4OrpA4YYwgpLCWCXO_7ox6nizIBeSuvyLL6BgXwxyCoe9XPf2Y49AyjbRLf9tXiRb5h9LVi4XYfs-DQgj4Q0TwFw-k3E_bqDVLMsEG7XgdiMAlH-Ir2HWuieEa_6RkSIoIGljEPxXwjxasP4p2qoo-02Akvi1SUssroOPhOy2neebmG4rNB6Lu87t6Gt2cuvlgS_87ndgd9XLvdEM'
    },
    {
      name: 'Oméprazole 20mg Gélules',
      sales: '540 Ventes',
      price: '3 100 F',
      icon: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBqI4pmn1zPdorSVF5V1IYlluMRN4_vth96GOQb5KTobMt9fz3Mo9gTZPjt2IMm0PIE4M5xJ1z0QErgyMz4ht1Ft76pjzWar9HXB2O_4ALuRvy3RE19Z8Iq3Hkshwbv1YojhsiXFi6SExfl4a_edfER6OGROLkF7vwGKDH71xNKYc8HfxHGmR1VTREFjR1ODVcza6gXjf1HsuxfaAPBJlvBsbrcL-VZndQvza7wO4iUlNeXfvbjsOyYXrDpbCoGE-RKRy07AOvHW3M'
    }
  ];

  return (
    <div className="p-6 space-y-6 max-w-[1600px] mx-auto">
      {/* 1. TOP 4 BENTO CARDS WITH 3D RENDERED ASSETS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Card 1: Ventes du jour */}
        <div className="neo-raised p-5 flex items-center justify-between group hover:border-blue-300 transition-all">
          <div className="space-y-1">
            <span className="text-[11px] font-bold tracking-wider uppercase text-slate-500">Ventes du jour</span>
            <h3 className="text-xl font-extrabold text-slate-900 font-data-mono">1 245 000 FCFA</h3>
            <div className="flex items-center gap-1 text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full w-fit">
              <span className="material-symbols-outlined text-[14px]">trending_up</span>
              <span>+12.5% vs Hier</span>
            </div>
          </div>
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAqpKD1sAHrUSr6ExxKoo_9eICtjyMW_2RTZ7q7zM7rIInVxMVDDe10D-w4HDl8UrzfEVrVSSbZACZtEDi7i--DhEDboBZt3gJVFeC3Ry89MlqYXxyx_kHcjUVhs1RJJ8kXGe8F5jRYZ9zJXhM2VdrnU6B-ZWTSwFXYS4yJe-smtiWcLG61UrIo4hJIc2KgEA2rTtA_ATfhSdyBuQ9NlTx8Y97rfg3ZyB39Yl_1dZUAg0Pk_MDZl8eiz0cIIUIdQyX8C5FLOLJhicg"
            alt="3D Pills Ventes"
            className="w-14 h-14 object-contain group-hover:scale-110 transition-transform"
          />
        </div>

        {/* Card 2: Articles en Stock */}
        <div className="neo-raised p-5 flex items-center justify-between group hover:border-blue-300 transition-all">
          <div className="space-y-1">
            <span className="text-[11px] font-bold tracking-wider uppercase text-slate-500">Articles en Stock</span>
            <h3 className="text-xl font-extrabold text-slate-900 font-data-mono">4 850 Btes</h3>
            <span className="text-[11px] font-medium text-slate-500">1 420 références actives</span>
          </div>
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAU79BAzfsBsJPoxN-ddOyh4-VNYvic3iVRuJ6v1Cw0KuIEyqGFjchRXomO1WKdlL2oD7iPTy4_0ahTOwAcAFYnZcgVsZgulHL3_PYWMan4oJbOlsEAwYFELXMQ_xKLHQ7Y2P6bjLgFbh3LKNjxkx4z04dBuAjyN9N9o4AwDQHSDPId3-mPzxobPUbFT877muCN6t3VENvzqNQ00kNABm3jVYaguKmVxQtuTnlYbpacC2imK90VUcTin7jc1WXD1aB0_pq2nPoNASo"
            alt="3D Blister Stock"
            className="w-14 h-14 object-contain group-hover:scale-110 transition-transform"
          />
        </div>

        {/* Card 3: Stock Faible */}
        <div 
          onClick={() => setActiveView('stock')}
          className="neo-raised p-5 flex items-center justify-between group hover:border-amber-300 transition-all cursor-pointer"
        >
          <div className="space-y-1">
            <span className="text-[11px] font-bold tracking-wider uppercase text-slate-500">Stock Faible</span>
            <h3 className="text-xl font-extrabold text-amber-600 font-data-mono">12 Articles</h3>
            <div className="flex items-center gap-1 text-[11px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full w-fit">
              <span className="material-symbols-outlined text-[14px]">warning</span>
              <span>Action Recommandée</span>
            </div>
          </div>
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDkPpp8rnOoqxSRO7dF7z65VeZAcoXKiZ-I5sqW8Y77fRMv-dw4Ol0awEhHAKkyWR5tjmq3lxdQ2cnOn2rUQSBkjYqIiCfWZBPxIvmHLZ4k0QZ8GBJfwMBBWkWZQ8qno8xPZwPypYELuzgOGQv2nn-oja5oHXG4-bwVQISe5yPPhvC-3lPMNWQO3AOvbWyH286NLAgK7l4ktUeKX6NTI7GY8TTYB-Pds77B7C_E1inCt1OwuOmxc2bOGNaKHp-Er7evMFghmNXP-Rw"
            alt="3D Bottle Alert"
            className="w-14 h-14 object-contain group-hover:scale-110 transition-transform"
          />
        </div>

        {/* Card 4: Ordonnances */}
        <div 
          onClick={() => setActiveView('ordonnances')}
          className="neo-raised p-5 flex items-center justify-between group hover:border-indigo-300 transition-all cursor-pointer"
        >
          <div className="space-y-1">
            <span className="text-[11px] font-bold tracking-wider uppercase text-slate-500">Ordonnances du jour</span>
            <h3 className="text-xl font-extrabold text-slate-900 font-data-mono">48 Traitées</h3>
            <span className="text-[11px] font-medium text-slate-500">Taux de délivrance 98%</span>
          </div>
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuD2Ygmo8TPwcvwgDA_y4A8F1Z5-v2KvYUJQ-PCl_uEbVzFz-rT_Aze6wRh04r4lTEQY6tNA2XteEUbfbGK7FIUHd9jvCM_1Rvf0MjhnLyigh2ExQ6QbUVFZ5Gju1ghCbMpG9po5-dg6wcWRBqpFz1x--gjtF3U4rLNB0Vv_IVi99pIjxYBhNREemQV_Lq6-l4sFoLCkisSBUazDPtvK9w0zfeJbBX969i3kTfm8XhBU9hGB2DL62dfrDRIATuK-9vIcewS3OgvwkWQ"
            alt="3D Clipboard Rx"
            className="w-14 h-14 object-contain group-hover:scale-110 transition-transform"
          />
        </div>
      </div>

      {/* 2. MIDDLE SECTION: GRAPH & TOP PRODUCTS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sales Curve Graph */}
        <div className="lg:col-span-2 neo-raised p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-800 text-base">Évolution des Ventes</h3>
              <p className="text-xs text-slate-500 font-medium">Analyse comparative sur les 7 derniers jours</p>
            </div>
            <div className="flex items-center gap-2 neo-inset px-3 py-1 text-xs font-semibold text-slate-600">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-600"></span>
              <span>Chiffre d'Affaires</span>
            </div>
          </div>

          {/* Graph Visualization */}
          <div className="h-64 neo-inset p-4 flex flex-col justify-between relative overflow-hidden">
            <div className="flex justify-between items-center text-[10px] text-slate-400 font-data-mono border-b border-slate-200/50 pb-1">
              <span>2.5M FCFA</span>
              <span>MAX: 2.1M</span>
            </div>

            {/* Custom Smooth Area Graph Simulation */}
            <div className="h-40 relative flex items-end justify-between px-4 gap-2">
              <svg className="absolute inset-0 w-full h-full text-blue-500/20" preserveAspectRatio="none" viewBox="0 0 100 100">
                <path d="M0,80 Q15,40 30,60 T60,20 T80,50 T100,10 L100,100 L0,100 Z" fill="currentColor" />
                <path d="M0,80 Q15,40 30,60 T60,20 T80,50 T100,10" fill="none" stroke="#2563eb" strokeWidth="3" />
              </svg>

              {/* Day Points */}
              {['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'].map((day, idx) => {
                const heights = [50, 70, 45, 90, 65, 85, 95];
                return (
                  <div key={day} className="flex flex-col items-center gap-1 z-10 group">
                    <div className="opacity-0 group-hover:opacity-100 bg-slate-900 text-white text-[10px] px-2 py-0.5 rounded font-data-mono transition-opacity">
                      {(heights[idx] * 20000).toLocaleString()} F
                    </div>
                    <div 
                      className="w-3 bg-blue-600 rounded-t-sm group-hover:bg-blue-400 transition-all"
                      style={{ height: `${heights[idx]}%` }}
                    ></div>
                    <span className="text-[11px] font-bold text-slate-600 mt-1">{day}</span>
                  </div>
                );
              })}
            </div>

            <div className="flex justify-between items-center text-[11px] font-semibold text-slate-500 pt-2 border-t border-slate-200/60">
              <span>Total Semaine: 9 850 000 FCFA</span>
              <span className="text-emerald-600 font-bold">+8.4% vs Semaine N-1</span>
            </div>
          </div>
        </div>

        {/* Top 5 Products */}
        <div className="neo-raised p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-800 text-base">Top 5 Produits Vendus</h3>
            <button 
              onClick={() => setActiveView('products')}
              className="text-xs font-semibold text-blue-600 hover:underline"
            >
              Voir tout
            </button>
          </div>

          <div className="space-y-3">
            {topProducts.map((prod, idx) => (
              <div key={idx} className="blister-pill p-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="w-5 font-extrabold text-slate-400 text-xs text-center">{idx + 1}</span>
                  <img src={prod.icon} alt={prod.name} className="w-9 h-9 object-contain" />
                  <div>
                    <h4 className="text-xs font-bold text-slate-800 leading-tight">{prod.name}</h4>
                    <span className="text-[11px] font-medium text-slate-500">{prod.sales}</span>
                  </div>
                </div>
                <span className="font-data-mono font-bold text-xs text-blue-600 shrink-0">{prod.price}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. BOTTOM SECTION: ALERTS & QUICK BLISTER ACTIONS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Notifications & Critical Alerts */}
        <div className="neo-raised p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-amber-500">notifications_active</span>
              <h3 className="font-bold text-slate-800 text-base">Alertes & Notifications Stock</h3>
            </div>
            <span className="text-xs font-bold text-amber-600 bg-amber-100 px-2.5 py-0.5 rounded-full">
              3 Requis
            </span>
          </div>

          <div className="space-y-3">
            {/* Alert 1 */}
            <div className="neo-inset p-3.5 flex items-center justify-between gap-3 border-l-4 border-amber-500">
              <div className="flex items-center gap-3">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBNWgbeJDkHHfyvKOMEZEdtnq0Nhgu6jxVz-JASdtKCDSfSzqSaKtS0OyWNo9AgZieWk-lHZeGLk2wDyrh592zsnbCXLNyLk07IXSy8xp_Rb3s1-a2_4GBomFVDId-6_afAF3um9zfUPyegU63uJW-ksWQmcFEsuWKh_HfIYc0Eqm_bmZYGnA_gobzwJuGzIPxCkKSWyyyughdD0ldxl0Qaalt6RJ1OrH6JIhI-8w6WulircFqMoQl7AqsrRtCeX4JjSJxRRI-zTmk"
                  alt="3D Warning"
                  className="w-10 h-10 object-contain"
                />
                <div>
                  <h4 className="text-xs font-bold text-slate-800">Stock Critique: Amoxicilline 500mg</h4>
                  <p className="text-[11px] text-slate-500">Reste 12 Btes en rayon • Seuil minimal 20 Btes</p>
                </div>
              </div>
              <button
                onClick={() => {
                  validateSuggestion('sug1');
                  setActiveView('stock');
                }}
                className="neo-btn-raised px-3 py-1.5 text-[11px] font-bold text-blue-600 hover:bg-blue-600 hover:text-white shrink-0"
              >
                Commander
              </button>
            </div>

            {/* Alert 2 */}
            <div className="neo-inset p-3.5 flex items-center justify-between gap-3 border-l-4 border-red-500">
              <div className="flex items-center gap-3">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAA5CXK_LpijmKfFx1Fa7emUm1JsEcr-WmDGCMec34rFudwwSuxA3lw3NbFKP6ZGBwAWWpocZygm3-g1DhstPOFCJNdEEFveUT6PhAkTgSpfl3TUlylMDUTx0ZcdcFgdW0O78hBdJyJo9dL0-nY_ynTwmKy0TIx563gpQMLm3XLTLV2L-W98GQ30QUOQwPRLxHAxcv6Il_3AFfp2jIxBjfVCbFtOHl9zUP_Ewnd9CVBuXxMcTCjFwBMdKxdzE1gyWSb2Lo6Pn2Gst8"
                  alt="3D Calendar"
                  className="w-10 h-10 object-contain"
                />
                <div>
                  <h4 className="text-xs font-bold text-slate-800">Alerte Péremption Proche (2 Mois)</h4>
                  <p className="text-[11px] text-slate-500">Doliprane 1000mg • Lot XA901 (45 Btes)</p>
                </div>
              </div>
              <button
                onClick={() => setActiveView('stock')}
                className="neo-btn-raised px-3 py-1.5 text-[11px] font-bold text-red-600 hover:bg-red-600 hover:text-white shrink-0"
              >
                Inspecter
              </button>
            </div>

            {/* Alert 3 */}
            <div className="neo-inset p-3.5 flex items-center justify-between gap-3 border-l-4 border-blue-500">
              <div className="flex items-center gap-3">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA7pwK18Ee_r6iR50nfzuXw75XxbOOo40RlgbKq0wksUc-B4YOtyC8ZQd6h8E8suJAUQPSVZ539-GZQtBT3R1DnfBQ3sV7_8qh_XuOjT_Ubw-Vrji7d5IPmHrqQrp2Cq5buq9AlP7kcgjm0BDADDBUhNLdV_V0CmDWh1b1z3CV1vM0b5thWjcApkW7r0M3UGNDz_DNDwd5vJKSSapAQEt40mWzTmlaa8ivfD72h2DNf0AcY43sZGp__tr3IBlwr6FizBjvw8XoohMs"
                  alt="3D Truck"
                  className="w-10 h-10 object-contain"
                />
                <div>
                  <h4 className="text-xs font-bold text-slate-800">Livraison Grossiste UBIPHARM</h4>
                  <p className="text-[11px] text-slate-500">BL #UBI-2023-889 disponible pour saisie</p>
                </div>
              </div>
              <button
                onClick={() => setActiveModal('ubipharm')}
                className="neo-btn-raised px-3 py-1.5 text-[11px] font-bold text-blue-600 hover:bg-blue-600 hover:text-white shrink-0"
              >
                Importer BL
              </button>
            </div>
          </div>
        </div>

        {/* Quick Actions Blister Pack Grid */}
        <div className="neo-raised p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-800 text-base">Actions Rapides Pharmacien</h3>
            <span className="text-xs font-medium text-slate-500">Pointeuse & Raccourcis Tactiles</span>
          </div>

          <div className="blister-pack-bg p-4 grid grid-cols-2 sm:grid-cols-3 gap-3">
            {/* Blister Button 1 */}
            <button
              onClick={() => setActiveView('sales')}
              className="blister-pill p-3.5 flex flex-col items-center justify-center gap-2 group cursor-pointer"
            >
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCPYXmAfqgok9NwOfyRryNmS1ysgINeUi00vYxyZe1SW8E_PqigpCzslVNfRK-9wQvJPJTOvPm0pN1pRh-EuZE8wicmgJwIFZZz9SKkw3dHeICwPtKXnO-MiY2WqzGdsuacKFMoivFlz-ePjMRrLXr4YI5tkIKREj3ymyijPvVO-iWEeF8Up6mrYMiPB1azQEQlFGDVYRrCueyzC0FszGFEPshcOX61GK07RGPnah4moVsqwmDdufrNGFL3jdw-JOrv5skocuOlRys"
                alt="POS Vente"
                className="w-10 h-10 object-contain group-hover:scale-110 transition-transform"
              />
              <span className="text-xs font-bold text-slate-800 text-center">Nouvelle Vente</span>
            </button>

            {/* Blister Button 2 */}
            <button
              onClick={() => setActiveView('stock')}
              className="blister-pill p-3.5 flex flex-col items-center justify-center gap-2 group cursor-pointer"
            >
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBBcXB3r30x-gBcEM_VV-0FVBAKmh5o7T7azAQ1vHnw3x9449_r1dk3sonWIQbxpOZX8H1p3jhvtQswWRVXdr4qDhvH1Z_q7okOVGmFCsVwjLWaoIrHcmEss9iDw8KDZTb4IxlGXszLXrpTLLw8WsuLzv0oNt-bI1v_Nyjd8p7wWSUM-1UGQz4HFQBfPMTh-F_awjPTOCzED_rYfQojuTFePXV9volwzbaghKiN3aIn8qeTf6piV7MHJu9IfXrHus2TejMNufqc1GA"
                alt="Saisie Réception"
                className="w-10 h-10 object-contain group-hover:scale-110 transition-transform"
              />
              <span className="text-xs font-bold text-slate-800 text-center">Saisie Réception</span>
            </button>

            {/* Blister Button 3 */}
            <button
              onClick={() => setActiveView('ordonnances')}
              className="blister-pill p-3.5 flex flex-col items-center justify-center gap-2 group cursor-pointer"
            >
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCeWVrJyS1IzLd90ZNUKjX8gQ1IOaw9nFE0vUaO_TmXmn6zthpgfPPbiVcyRW0w5Dp2c3NumDzpkHIos77yvo13K1PRgs5dnBGYyelsLLS0ILZFps5JMYCxTDRPV7CHJtL7wFlddW7HIkA_eDeGl9MW-NEcPJzeX5JarV1l8S2mSvq3jk2gWafHZ-mLZYHuhqaUDjHyzsWt8Dxm3ArLEtEwcDs3LxRdGDMtNtOi3V8EwtA39QoWCTWSuePGpDCTcjSZzU3E39hQAXY"
                alt="Rx Ordonnance"
                className="w-10 h-10 object-contain group-hover:scale-110 transition-transform"
              />
              <span className="text-xs font-bold text-slate-800 text-center">Ordonnance Rx</span>
            </button>

            {/* Blister Button 4 */}
            <button
              onClick={() => setActiveView('products')}
              className="blister-pill p-3.5 flex flex-col items-center justify-center gap-2 group cursor-pointer"
            >
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA7wFjQ732nPp3k2hTkmop52Q405zP9jhKMJV0dTCTsdZDx_TeWp4sVdDG31w0n7_tD0o5w4ih_ht9A9lRlxARUvi_CFgc_LKOw4Nveiw49W4DjrbfpPpSciDjXhE4v2Eeeo0GEeiMNsnUSBYo09ICS4_CSQMzOpuNWyel-e_d9ANjlQYY2dHlmqykovWx-MYw7T_9ApdcGxPyzDPRWrt_LVWZGmaX4C5z-wenf6HYcJPbC6McKQNNPUEwE1bCrY-bxEC_WL_oiRow"
                alt="Inventaire"
                className="w-10 h-10 object-contain group-hover:scale-110 transition-transform"
              />
              <span className="text-xs font-bold text-slate-800 text-center">Fiches Produits</span>
            </button>

            {/* Blister Button 5 */}
            <button
              onClick={() => setActiveView('reports')}
              className="blister-pill p-3.5 flex flex-col items-center justify-center gap-2 group cursor-pointer"
            >
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBR6w6S3sI54xkNN47IuFRHdI2gdrQzDr3Lq3JQjBzhxUKUB_NaotVCFLvnQI9zkZQyODCoXGsLumoMb0bLToPE8p12MPqqwC_qxegKk85gJ1_Y764he6DyEFGdVgF4mPzv4Ds31cB6FqscoYe_kNrshlJeOd7KdHCxStEKK7FB7ZvDGTC5C3pof0KyQSzVlze2EHsjciWBZLvmv7GX7tA4QoFRZoPCfycn2B8m2-3uIYzA7bl8-N9TMfc6V1Ry_g2z0txUsUzqIwo"
                alt="Rapports"
                className="w-10 h-10 object-contain group-hover:scale-110 transition-transform"
              />
              <span className="text-xs font-bold text-slate-800 text-center">Bilan Ventes</span>
            </button>

            {/* Blister Button 6 */}
            <button
              onClick={() => setActiveView('clients')}
              className="blister-pill p-3.5 flex flex-col items-center justify-center gap-2 group cursor-pointer"
            >
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAXokJxHLyfTPWLX9aeCaNQD6lm0Xof3Sj7KwpY58xkx2DU404yAPaUt_PqX_d2BKDmBit9wYb8AsQBd48aABYr3fhaKXrpxz3xYLb5pqNee8C694EuXbuRszFflv_dqyc1McS9KYw7ylt1VSHaHZb1gyv2bIxAO7lmbNrPEoUHDSpz6OXL1UiPUVt6Wu15271RIVM4GUhnDQ6h6nlUXRXeojcPTsmM6fMFV-mvJ73O-ZGkytq1IX07BrkrBA1rDQNwP_L5E9yLPD0"
                alt="Clients"
                className="w-10 h-10 object-contain group-hover:scale-110 transition-transform"
              />
              <span className="text-xs font-bold text-slate-800 text-center">Comptes Clients</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
