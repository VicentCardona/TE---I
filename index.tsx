import React, { useState, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';

// --- Types & State Management ---

type ViewState = 'home' | 'up1_notes' | 'up1_formulas' | 'up2_notes' | 'up2_formulas';

interface AppState {
  currentView: ViewState;
}

// --- Helper Components ---

const SectionTitle = ({ children, color = "text-[#2156A0]" }: { children: React.ReactNode, color?: string }) => (
  <h2 className={`text-2xl font-bold ${color} border-b-2 border-slate-200 pb-3 mb-6 mt-12`}>
    {children}
  </h2>
);

const SubTitle = ({ children }: { children: React.ReactNode }) => (
  <h3 className="text-xl font-semibold text-[#2156A0] pt-4 mb-2">{children}</h3>
);

const FormulaBox = ({ title, children }: { title?: string, children: React.ReactNode }) => (
  <div className="bg-slate-100 p-4 rounded-lg mt-2 mb-4 border-l-4 border-blue-500">
    {title && <p className="font-semibold text-slate-700 mb-2">{title}</p>}
    <div className="overflow-x-auto">
      {children}
    </div>
  </div>
);

const DiagramBox = ({ title, children }: { title?: string, children: React.ReactNode }) => (
    <div className="bg-white border border-slate-200 p-6 rounded-lg my-4 flex flex-col items-center shadow-sm">
        {title && <h4 className="font-semibold text-slate-600 mb-4">{title}</h4>}
        {children}
    </div>
);

const PrintButton = () => (
  <button 
    onClick={() => window.print()} 
    className="no-print bg-slate-700 text-white font-semibold px-4 py-2 rounded-lg shadow-md hover:bg-slate-800 transition-colors flex items-center gap-2"
  >
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0110.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0l.229 2.523a1.125 1.125 0 01-1.12 1.227H7.231c-.662 0-1.18-.568-1.12-1.227L6.34 18m11.318 0h1.091A2.25 2.25 0 0021 15.75V9.456c0-1.081-.768-2.015-1.837-2.175a48.055 48.055 0 00-1.913-.247M6.34 18H5.25A2.25 2.25 0 013 15.75V9.456c0-1.081.768-2.015 1.837-2.175a48.041 48.041 0 011.913-.247m10.5 0a48.536 48.536 0 00-10.5 0m10.5 0V3.375c0-.621-.504-1.125-1.125-1.125h-8.25c-.621 0-1.125.504-1.125 1.125v3.659M18 10.5h.008v.008H18V10.5zm-3 0h.008v.008H15V10.5z" />
    </svg>
    Imprimir
  </button>
);

// --- Page Components ---

const HomePage = ({ navigate }: { navigate: (view: ViewState) => void }) => {
  return (
    <div>
        <h2 className="text-2xl font-bold text-[#2156A0] border-b-2 border-[#4FCCE8] pb-3 mb-8">Itinerari Formatiu del Curs</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* UP 1 */}
            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-[#D4560B] flex flex-col justify-between hover:shadow-lg transition-shadow">
                <div>
                    <span className="inline-block bg-slate-100 text-[#D4560B] text-xs font-bold px-3 py-1 rounded-full mb-3">PAS 1: FONAMENTS</span>
                    <h3 className="text-xl font-semibold text-[#2156A0] mb-2">UP 1: Anàlisi de Sistemes Mecànics</h3>
                    <p className="text-slate-600 mb-4 text-sm">Domini dels principis de cinemàtica i dinàmica aplicats a mecanismes, amb èmfasi en el càlcul i la resolució de problemes.</p>
                </div>
                <div className="flex flex-wrap gap-2 mt-4">
                    <button onClick={() => navigate('up1_notes')} className="flex-grow text-center bg-[#D4560B] text-white text-xs font-semibold px-3 py-2 rounded hover:bg-opacity-90 transition-colors">
                        Apunts &rarr;
                    </button>
                    <button onClick={() => navigate('up1_formulas')} className="flex-grow text-center bg-[#2156A0] text-white text-xs font-semibold px-3 py-2 rounded hover:bg-blue-800 transition-colors">
                        Formulari &rarr;
                    </button>
                </div>
            </div>

            {/* UP 2 - ACTIVE NOW */}
            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-[#EAB308] flex flex-col justify-between hover:shadow-lg transition-shadow">
                <div>
                    <span className="inline-block bg-slate-100 text-[#EAB308] text-xs font-bold px-3 py-1 rounded-full mb-3">PAS 2: FONAMENTS</span>
                    <h3 className="text-xl font-semibold text-[#2156A0] mb-2">UP 2: Electricitat i Corrent Continu</h3>
                    <p className="text-slate-600 mb-4 text-sm">Anàlisi de circuits complexos, Llei d'Ohm Generalitzada, Kirchhoff i Màquines Elèctriques.</p>
                </div>
                 <div className="flex flex-wrap gap-2 mt-4">
                    <button onClick={() => navigate('up2_notes')} className="flex-grow text-center bg-[#EAB308] text-white text-xs font-semibold px-3 py-2 rounded hover:bg-opacity-90 transition-colors">
                        Apunts &rarr;
                    </button>
                    <button onClick={() => navigate('up2_formulas')} className="flex-grow text-center bg-[#2156A0] text-white text-xs font-semibold px-3 py-2 rounded hover:bg-blue-800 transition-colors">
                        Formulari &rarr;
                    </button>
                </div>
            </div>

            {/* UP 3 */}
            <div className="bg-white p-6 rounded-lg shadow-md opacity-60 flex flex-col justify-between border-l-4 border-slate-300">
                <div>
                    <span className="inline-block bg-slate-100 text-slate-400 text-xs font-bold px-3 py-1 rounded-full mb-3">PAS 3: DISSENY</span>
                    <h3 className="text-xl font-semibold text-slate-500 mb-2">UP 3: Materials i Fabricació</h3>
                    <p className="text-slate-500 text-sm">Selecció de materials, disseny CAD i ús de tecnologies de fabricació per a la creació de prototips.</p>
                </div>
                <div className="mt-4 text-xs font-semibold text-slate-400 italic">Properament</div>
            </div>

            {/* UP 4 */}
            <div className="bg-white p-6 rounded-lg shadow-md opacity-60 flex flex-col justify-between border-l-4 border-slate-300">
                <div>
                    <span className="inline-block bg-slate-100 text-slate-400 text-xs font-bold px-3 py-1 rounded-full mb-3">PAS 4: APLICACIÓ</span>
                    <h3 className="text-xl font-semibold text-slate-500 mb-2">UP 4: Projecte Retotech</h3>
                    <p className="text-slate-500 text-sm">Aplicació integrada de coneixements en el desenvolupament d'un prototip funcional i programable.</p>
                </div>
                 <div className="mt-4 text-xs font-semibold text-slate-400 italic">Properament</div>
            </div>

             {/* UP 5 */}
            <div className="bg-white p-6 rounded-lg shadow-md opacity-60 flex flex-col justify-between border-l-4 border-slate-300">
                <div>
                    <span className="inline-block bg-slate-100 text-slate-400 text-xs font-bold px-3 py-1 rounded-full mb-3">PAS 5: ANÀLISI</span>
                    <h3 className="text-xl font-semibold text-slate-500 mb-2">UP 5: Energia i Sostenibilitat</h3>
                    <p className="text-slate-500 text-sm">Anàlisi de sistemes des del punt de vista de l'eficiència energètica i l'impacte ambiental.</p>
                </div>
                 <div className="mt-4 text-xs font-semibold text-slate-400 italic">Properament</div>
            </div>

             {/* UP 6 */}
            <div className="bg-white p-6 rounded-lg shadow-md opacity-60 flex flex-col justify-between border-l-4 border-slate-300">
                <div>
                    <span className="inline-block bg-slate-100 text-slate-400 text-xs font-bold px-3 py-1 rounded-full mb-3">PAS 6: SÍNTESI</span>
                    <h3 className="text-xl font-semibold text-slate-500 mb-2">UP 6: Síntesi de Sistemes</h3>
                    <p className="text-slate-500 text-sm">Resolució de problemes integradors i preparació per als reptes de Tecnologia i Enginyeria II.</p>
                </div>
                 <div className="mt-4 text-xs font-semibold text-slate-400 italic">Properament</div>
            </div>
        </div>
    </div>
  );
};

const UP1Notes = () => (
    <div className="space-y-8 animate-fade-in">
        <div className="bg-[#D4560B] text-white p-6 rounded-xl shadow-md mb-8">
            <h1 className="text-2xl font-bold">UP 1: Anàlisi de Sistemes Mecànics</h1>
            <p className="mt-2 text-orange-100">Fonaments físics per al càlcul i anàlisi de màquines i mecanismes.</p>
        </div>

        <section>
            <SectionTitle color="text-[#D4560B]">1. Magnituds Fonamentals del Moviment</SectionTitle>
            <div className="space-y-6">
                <SubTitle>Força ($F$)</SubTitle>
                <p>Una <strong>força</strong> és una interacció que provoca una acceleració sobre un cos. Es regeix per la Segona Llei de Newton.</p>
                <FormulaBox>
                    $$ F = m \cdot a $$
                    <p className="text-sm text-slate-600 mt-2">On $F$ és la força (N), $m$ la massa (kg) i $a$ l'acceleració (m/s²).</p>
                </FormulaBox>
                
                <SubTitle>Treball ($W$)</SubTitle>
                <p>El <strong>treball</strong> és l'energia transferida per una força al llarg d'un desplaçament.</p>
                <FormulaBox>$$ W = F \cdot d \cdot \cos(\alpha) $$</FormulaBox>
                
                <SubTitle>Potència ($P$)</SubTitle>
                <p>La <strong>potència</strong> mesura la rapidesa amb què es realitza un treball.</p>
                <FormulaBox>
                    <div><p className="font-semibold">Definició General:</p>{`$$ P = \\frac{W}{t} $$`}</div>
                    <div className="mt-2"><p className="font-semibold">En Moviment Lineal:</p>$$ P = F \cdot v $$</div>
                </FormulaBox>
            </div>
        </section>

        <section>
            <SectionTitle color="text-[#D4560B]">2. El Món del Gir: Moviment Rotatori</SectionTitle>
            <SubTitle>Velocitat Lineal vs. Velocitat Angular</SubTitle>
            <p className="mb-4">En un cos que gira, tots els punts tenen la mateixa <strong>velocitat angular ($\omega$)</strong>, mesurada en rad/s, però diferent <strong>velocitat lineal ($v$)</strong>.</p>
            <FormulaBox title="La Relació entre v i ω">
                {`$$ v = \\omega \\cdot r $$`}
                <p className="text-sm text-slate-600 mt-2"><strong>Conversió:</strong> {`$\\omega (rad/s) = N (rpm) \\cdot \\frac{2\\pi}{60}$`}</p>
            </FormulaBox>

            <SubTitle>Parell Motor ($M$)</SubTitle>
            <p>El <strong>parell motor</strong> és la capacitat d'una força per provocar un gir.</p>
            <FormulaBox>$$ M = F \cdot d $$</FormulaBox>

            <SubTitle>Potència en Rotació</SubTitle>
            <FormulaBox>{`$$ P_{rot} = M \\cdot \\omega $$`}</FormulaBox>
        </section>

        <section>
            <SectionTitle color="text-[#D4560B]">3. Energia i Rendiment</SectionTitle>
             <FormulaBox title="Energia Mecànica">
                {`$$ E_c = \\frac{1}{2} m v^2 $$`}
                $$ E_p = m \cdot g \cdot h $$
                {`$$ E_{mec} = E_{c} + E_{p} $$`}
            </FormulaBox>
            <SubTitle>Rendiment ($\eta$)</SubTitle>
            <p>El <strong>rendiment</strong> mesura l'eficiència d'una màquina.</p>
            <FormulaBox>
                {`$$ \\eta = \\frac{P_{útil}}{P_{subministrada}} = \\frac{P_{sortida}}{P_{entrada}} $$`}
            </FormulaBox>
        </section>

         <section>
            <SectionTitle color="text-[#D4560B]">4. Transmissió de Moviment</SectionTitle>
            <SubTitle>Relació de Transmissió ($i$)</SubTitle>
            <FormulaBox>
                 {`$$ i = \\frac{\\omega_{ent}}{\\omega_{sort}} = \\frac{N_{ent}}{N_{sort}} = \\frac{Z_{sort}}{Z_{ent}} = \\frac{D_{sort}}{D_{ent}} $$`}
            </FormulaBox>
            <SubTitle>Anàlisi de Potència i Parell</SubTitle>
             <FormulaBox>
                {`$$ P_{sortida} = P_{entrada} \\cdot \\eta $$`}
                {`$$ M_{sortida} = M_{entrada} \\cdot i \\cdot \\eta $$`}
            </FormulaBox>
        </section>
    </div>
);

const UP1Formulas = () => (
    <div className="space-y-6">
        <div className="bg-[#D4560B] text-white p-4 rounded-xl shadow-md mb-6 flex justify-between items-center print:hidden">
            <div>
                <h1 className="text-xl font-bold">Formulari Examen - UP 1</h1>
                <p className="text-orange-100 text-sm">Recull de fórmules d'Anàlisi de Sistemes Mecànics.</p>
            </div>
             <PrintButton />
        </div>
        
        <div className="print-only mb-6 border-b border-black pb-4">
             <h1 className="text-2xl font-bold">Formulari Tecnologia i Enginyeria I - UP 1</h1>
             <p className="text-lg mt-4">Nom i Cognoms: _________________________________________________</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 print:grid-cols-2 print:gap-4 print:text-sm">
             <div className="space-y-6 print:space-y-4">
                 <div className="border border-slate-300 rounded p-4 bg-white shadow-sm">
                    <h4 className="font-bold text-blue-800 border-b border-slate-200 pb-2 mb-3">Fonaments Físics (Lineals)</h4>
                    <p><strong>Força:</strong> $F = m \cdot a$</p>
                    <p><strong>Treball:</strong> $W = F \cdot d \cdot \cos(\alpha)$</p>
                    <p><strong>Potència:</strong> {`$P = \\frac{W}{t} = F \\cdot v$`}</p>
                </div>

                 <div className="border border-slate-300 rounded p-4 bg-white shadow-sm">
                    <h4 className="font-bold text-blue-800 border-b border-slate-200 pb-2 mb-3">Rotació</h4>
                    <p><strong>Conversió:</strong> {`$\\omega = N \\cdot \\frac{2\\pi}{60}$`}</p>
                    <p><strong>Velocitat Lineal:</strong> {`$v = \\omega \\cdot r$`}</p>
                    <p><strong>Parell Motor:</strong> $M = F \cdot d$</p>
                    <p><strong>Potència:</strong> {`$P = M \\cdot \\omega$`}</p>
                </div>
                
                 <div className="border border-slate-300 rounded p-4 bg-white shadow-sm">
                    <h4 className="font-bold text-blue-800 border-b border-slate-200 pb-2 mb-3">Màquines Simples</h4>
                    <p><strong>Avantatge Mecànic:</strong> {`$AM = \\frac{F_R}{F_P}$`}</p>
                    <p><strong>Palanca:</strong> $F_P \cdot d_P = F_R \cdot d_R$</p>
                    <p><strong>Polispast:</strong> $AM = n$ (n = politges mòbils)</p>
                </div>
            </div>

            <div className="space-y-6 print:space-y-4">
                 <div className="border border-slate-300 rounded p-4 bg-white shadow-sm">
                    <h4 className="font-bold text-blue-800 border-b border-slate-200 pb-2 mb-3">Energia</h4>
                    <p><strong>Cinètica:</strong> {`$E_c = \\frac{1}{2}mv^2$`}</p>
                    <p><strong>Potencial:</strong> $E_p = mgh$</p>
                    <p><strong>Rendiment:</strong> {`$\\eta = \\frac{P_{útil}}{P_{total}}$`}</p>
                </div>

                 <div className="border border-slate-300 rounded p-4 bg-white shadow-sm">
                    <h4 className="font-bold text-blue-800 border-b border-slate-200 pb-2 mb-3">Transmissió ({`$i = \\frac{\\omega_{ent}}{\\omega_{sort}}$`})</h4>
                    <p><strong>Politges:</strong> {`$i = \\frac{D_{sort}}{D_{ent}}$`}</p>
                    <p><strong>Engranatges:</strong> {`$i = \\frac{Z_{sort}}{Z_{ent}}$`}</p>
                    <div className="mt-2 pt-2 border-t border-dashed border-slate-300">
                        <p><strong>Potència Sortida:</strong> {`$P_{sort} = P_{ent} \\cdot \\eta$`}</p>
                        <p><strong>Parell Sortida:</strong> {`$M_{sort} = M_{ent} \\cdot i \\cdot \\eta$`}</p>
                    </div>
                </div>

                <div className="border border-slate-300 rounded p-4 bg-white shadow-sm">
                    <h4 className="font-bold text-blue-800 border-b border-slate-200 pb-2 mb-3">Transformació</h4>
                    <p><strong>Pinyó-Cremallera (L):</strong> $L = \pi \cdot m \cdot Z$</p>
                    <p><strong>Cargol-Femella (v):</strong> $v = N \cdot p$</p>
                </div>
            </div>
        </div>
    </div>
);


const UP2Notes = () => (
    <div className="space-y-8 animate-fade-in">
        <div className="bg-[#EAB308] text-white p-6 rounded-xl shadow-md mb-8">
            <h1 className="text-2xl font-bold">UP 2: Electricitat i Corrent Continu</h1>
            <p className="mt-2 text-yellow-100">Naturalesa del corrent, lleis fonamentals, anàlisi de circuits i màquines elèctriques.</p>
        </div>

        {/* 1. Naturalesa del Corrent */}
        <section>
            <SectionTitle color="text-[#EAB308]">1. La Naturalesa del Corrent Elèctric</SectionTitle>
            
            <SubTitle>L'Àtom i les Càrregues</SubTitle>
            <p className="mb-4">Tota la matèria està formada per àtoms. Al nucli hi trobem protons (càrrega +) i neutrons (neutres), mentre que els <strong>electrons</strong> (càrrega -) orbiten al voltant. L'electricitat és el moviment d'aquests electrons lliures a través d'un material conductor.</p>
            
            <SubTitle>El Sentit del Corrent</SubTitle>
            <div className="flex flex-col md:flex-row gap-6 items-center bg-yellow-50 p-6 rounded-lg border border-yellow-200">
                <div className="flex-1">
                    <ul className="list-disc list-inside space-y-2">
                        <li><strong>Sentit Real:</strong> Els electrons (negatius) viatgen del pol negatiu (-) al positiu (+).</li>
                        <li><strong>Sentit Convencional:</strong> Històricament es va definir que el corrent va del pol positiu (+) al negatiu (-). <strong>Aquest és el que utilitzarem per als càlculs.</strong></li>
                    </ul>
                </div>
                <div className="w-full md:w-48 h-24 bg-white border border-slate-300 relative rounded flex items-center justify-center overflow-hidden">
                    <div className="absolute top-1/2 left-4 right-4 h-1 bg-slate-800"></div>
                    <div className="absolute top-1/2 left-1/2 transform -translate-y-1/2 -translate-x-1/2 bg-blue-500 text-white text-xs px-2 py-1 rounded">e⁻ &rarr;</div>
                    <div className="absolute top-2 right-2 text-red-600 font-bold">+</div>
                    <div className="absolute top-2 left-2 text-blue-600 font-bold">-</div>
                    <div className="absolute bottom-2 w-full text-center text-[10px] text-slate-500">Sentit Real</div>
                </div>
            </div>

            <SubTitle>Classes de Corrent Elèctric</SubTitle>
            <div className="grid md:grid-cols-2 gap-8 mt-4">
                <DiagramBox title="Corrent Continu (CC / DC)">
                    <svg viewBox="0 0 200 100" className="w-full h-32 border-b border-l border-slate-400">
                        <path d="M0,50 L200,50" stroke="#EAB308" strokeWidth="4" />
                        <text x="10" y="20" fill="#64748b" fontSize="12">Voltatge (V)</text>
                        <text x="150" y="90" fill="#64748b" fontSize="12">Temps (t)</text>
                    </svg>
                    <p className="mt-4 text-sm text-center">Els electrons circulen sempre en el mateix sentit i amb intensitat constant (Ex: Piles, Bateries).</p>
                </DiagramBox>
                <DiagramBox title="Corrent Altern (CA / AC)">
                     <svg viewBox="0 0 200 100" className="w-full h-32 border-b border-l border-slate-400">
                        <path d="M0,50 Q50,0 100,50 T200,50" stroke="#2156A0" strokeWidth="4" fill="none"/>
                         <text x="10" y="20" fill="#64748b" fontSize="12">Voltatge (V)</text>
                        <text x="150" y="90" fill="#64748b" fontSize="12">Temps (t)</text>
                    </svg>
                    <p className="mt-4 text-sm text-center">Els electrons canvien de sentit periòdicament (50 vegades per segon a Europa). (Ex: Endolls de casa).</p>
                </DiagramBox>
            </div>
        </section>

        {/* 2. Magnituds Fonamentals */}
        <section>
            <SectionTitle color="text-[#EAB308]">2. Magnituds Elèctriques</SectionTitle>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="bg-white p-4 rounded shadow border-t-4 border-yellow-400">
                    <h4 className="font-bold text-lg mb-2">Tensió (V)</h4>
                    <p className="text-sm text-slate-600">Energia per unitat de càrrega. Diferència de potencial.</p>
                    <p className="font-bold mt-2">Volt (V)</p>
                </div>
                <div className="bg-white p-4 rounded shadow border-t-4 border-yellow-400">
                    <h4 className="font-bold text-lg mb-2">Intensitat (I)</h4>
                    <p className="text-sm text-slate-600">Cabal d'electrons (Coulombs/segon).</p>
                    <p className="font-bold mt-2">Amper (A)</p>
                </div>
                <div className="bg-white p-4 rounded shadow border-t-4 border-yellow-400">
                    <h4 className="font-bold text-lg mb-2">Resistència (R)</h4>
                    <p className="text-sm text-slate-600">Oposició al pas del corrent. Depèn del material.</p>
                    <p className="font-bold mt-2">Ohm ($\Omega$)</p>
                </div>
            </div>
            <FormulaBox title="Llei d'Ohm (Receptors passius)">
                $$ V = I \cdot R $$
            </FormulaBox>
            <SubTitle>Resistència d'un conductor (Llei de Pouillet)</SubTitle>
             <FormulaBox>
                {`$$ R = \\rho \\cdot \\frac{L}{S} $$`}
                <p className="text-sm text-slate-600 mt-2">$\rho$ = Resistivitat, $L$ = Longitud, $S$ = Secció.</p>
            </FormulaBox>
        </section>

        {/* 3. Llei d'Ohm Generalitzada */}
        <section>
            <SectionTitle color="text-[#EAB308]">3. Llei d'Ohm Generalitzada</SectionTitle>
            <p>En un circuit real tenim generadors (piles) i receptors (motors, bombetes). Els generadors tenen una <strong>força electromotriu ($E$)</strong> i els motors una <strong>força contraelectromotriu ($E'$)</strong>. A més, tots tenen resistències internes ($r, r'$).</p>
            
            <div className="flex flex-col md:flex-row gap-4 my-6">
                <div className="flex-1 bg-green-50 p-4 rounded border border-green-200">
                    <h4 className="font-bold text-green-800">Generador ($E, r$)</h4>
                    <p className="text-sm">Transforma energia no elèctrica en elèctrica.</p>
                    <p className="text-sm mt-2">Tensió en borns: $V = E - I \cdot r$</p>
                </div>
                <div className="flex-1 bg-red-50 p-4 rounded border border-red-200">
                    <h4 className="font-bold text-red-800">Receptor ($E', r'$)</h4>
                    <p className="text-sm">Transforma energia elèctrica en mecànica/química (Ex: Motor).</p>
                    <p className="text-sm mt-2">Tensió en borns: $V = E' + I \cdot r'$</p>
                </div>
            </div>

            <FormulaBox title="Fórmula Generalitzada per a Circuit Sèrie">
                {`$$ I = \\frac{\\sum E - \\sum E'}{\\sum R_{ext} + \\sum r + \\sum r'} $$`}
                <p className="text-sm text-slate-600 mt-2">La intensitat és igual a la suma de forces electromotrius menys les contraelectromotrius, dividit per la resistència total del circuit (externes + internes).</p>
            </FormulaBox>
        </section>

        {/* 4. Anàlisi de Circuits */}
        <section>
            <SectionTitle color="text-[#EAB308]">4. Associació de Circuits</SectionTitle>
            
            <div className="space-y-8">
                <div>
                    <SubTitle>Circuit Sèrie</SubTitle>
                    <p>Un sol camí per al corrent. Si un element falla, tot s'atura.</p>
                     <FormulaBox>
                        {`$$ R_{eq} = R_1 + R_2 + ... $$`}
                        $$ I_T = I_1 = I_2 $$ (Constant)
                        $$ V_T = V_1 + V_2 + ... $$ (Es reparteix)
                    </FormulaBox>
                </div>

                <div>
                    <SubTitle>Circuit Paral·lel</SubTitle>
                    <p>Múltiples camins (branques). Si un falla, els altres funcionen.</p>
                     <FormulaBox>
                        {`$$ \\frac{1}{R_{eq}} = \\frac{1}{R_1} + \\frac{1}{R_2} + ... $$`}
                         $$ V_T = V_1 = V_2 $$ (Constant)
                         $$ I_T = I_1 + I_2 + ... $$ (Es reparteix)
                    </FormulaBox>
                </div>

                <div>
                    <SubTitle>Circuits Mixtes</SubTitle>
                    <p>Combinació de sèrie i paral·lel. Per resoldre'ls:</p>
                    <ol className="list-decimal list-inside mt-2 space-y-1 bg-slate-50 p-4 rounded border border-slate-200">
                        <li>Identificar grups de resistències senzilles (paral·lels o sèries clars).</li>
                        <li>Calcular la seva resistència equivalent parcial.</li>
                        <li>Redibuixar el circuit simplificat.</li>
                        <li>{`Repetir fins a obtenir una única $R_{eq}$ total.`}</li>
                        <li>{`Calcular $I_{total}$ i anar desfent passos enrere per trobar V i I parcials.`}</li>
                    </ol>
                </div>
            </div>
        </section>

        {/* 5. Lleis de Kirchhoff */}
        <section>
            <SectionTitle color="text-[#EAB308]">5. Lleis de Kirchhoff</SectionTitle>
            <p className="mb-4">Per a xarxes complexes on no podem simplificar només amb sèrie/paral·lel.</p>

            <SubTitle>1a Llei: Llei dels Nusos</SubTitle>
            <DiagramBox>
                 <svg viewBox="0 0 200 100" className="w-48 h-24">
                    <circle cx="100" cy="50" r="4" fill="black" />
                    <line x1="20" y1="50" x2="100" y2="50" stroke="black" strokeWidth="2" markerEnd="url(#arrow)" />
                    <line x1="100" y1="50" x2="180" y2="20" stroke="black" strokeWidth="2" markerEnd="url(#arrow)" />
                    <line x1="100" y1="50" x2="180" y2="80" stroke="black" strokeWidth="2" markerEnd="url(#arrow)" />
                    <text x="30" y="40" fontSize="12">I1 (entra)</text>
                    <text x="140" y="30" fontSize="12">I2 (surt)</text>
                    <text x="140" y="80" fontSize="12">I3 (surt)</text>
                </svg>
                <p className="mt-2 text-center text-sm italic">La suma de corrents que entren és igual a la suma dels que surten.</p>
            </DiagramBox>
            <FormulaBox>
                {`$$ \\sum I_{entrades} = \\sum I_{sortides} $$`}
            </FormulaBox>

            <SubTitle>2a Llei: Llei de les Malles</SubTitle>
            <p>En qualsevol camí tancat (malla), la suma de les caigudes de tensió és igual a la suma de les forces electromotrius.</p>
            <FormulaBox>
                 {`$$ \\sum E = \\sum (I \\cdot R) $$`}
            </FormulaBox>
            <div className="bg-red-50 p-4 rounded border border-red-200 text-sm mt-4">
                <strong>Conveni de Signes:</strong>
                <ul className="list-disc list-inside mt-1">
                    <li>Generadors ($E$): Positiu si travessem de (-) a (+).</li>
                    <li>Resistències ($I \cdot R$): Positiu si caminem a favor del corrent.</li>
                </ul>
            </div>
        </section>

         {/* 6. Màquines Elèctriques */}
         <section>
            <SectionTitle color="text-[#EAB308]">6. Màquines Elèctriques</SectionTitle>
            <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white p-5 rounded-lg shadow-sm border border-slate-200">
                    <h4 className="font-bold text-[#2156A0] text-lg mb-2">Generadors</h4>
                    <p className="text-sm mb-2">Transformen energia mecànica en elèctrica.</p>
                    <ul className="list-disc list-inside text-sm text-slate-600">
                        <li><strong>Dinamos:</strong> Produeixen Corrent Continu. Utilitzen un col·lector de delgues.</li>
                        <li><strong>Alternadors:</strong> Produeixen Corrent Altern. Utilitzen anells lliscants.</li>
                    </ul>
                </div>
                 <div className="bg-white p-5 rounded-lg shadow-sm border border-slate-200">
                    <h4 className="font-bold text-[#2156A0] text-lg mb-2">Motors</h4>
                    <p className="text-sm mb-2">Transformen energia elèctrica en mecànica.</p>
                    <ul className="list-disc list-inside text-sm text-slate-600">
                        <li><strong>Motor CC:</strong> Reversible (pot actuar com a dinamo).</li>
                        <li><strong>Motor CA:</strong> Síncrons i Asíncrons (d'inducció).</li>
                    </ul>
                </div>
            </div>
             <FormulaBox title="Rendiment en Màquines">
                 {`$$ \\eta = \\frac{P_{útil}}{P_{absorbida}} $$`}
                 <p className="text-sm text-slate-600 mt-2">{`En un motor: $P_{abs} = V \\cdot I$ i $P_{útil} = P_{abs} - P_{pèrdues}$`}</p>
            </FormulaBox>
        </section>
    </div>
);

const UP2Formulas = () => (
    <div className="space-y-6">
        <div className="bg-[#EAB308] text-white p-4 rounded-xl shadow-md mb-6 flex justify-between items-center print:hidden">
            <div>
                <h1 className="text-xl font-bold">Formulari Examen - UP 2</h1>
                <p className="text-yellow-100 text-sm">Recull de fórmules d'Electricitat, Ohm Generalitzada i Kirchhoff.</p>
            </div>
             <PrintButton />
        </div>
        
        <div className="print-only mb-6 border-b border-black pb-4">
             <h1 className="text-2xl font-bold">Formulari Tecnologia i Enginyeria I - UP 2</h1>
             <p className="text-lg mt-4">Nom i Cognoms: _________________________________________________</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 print:grid-cols-2 print:gap-4 print:text-sm">
             
             {/* Box 1: Conceptes Bàsics */}
             <div className="space-y-6 print:space-y-4">
                 <div className="border border-slate-300 rounded p-4 bg-white shadow-sm">
                    <h4 className="font-bold text-blue-800 border-b border-slate-200 pb-2 mb-3">Lleis Fonamentals</h4>
                    <p className="mb-2"><strong>Llei d'Ohm:</strong> $V = I \cdot R$</p>
                    <p className="mb-2"><strong>Resistència (Pouillet):</strong> {`$R = \\rho \\frac{L}{S}$`}</p>
                    <p className="mb-2"><strong>Potència:</strong> $P = V \cdot I = I^2 \cdot R$</p>
                    <p><strong>Energia:</strong> $E = P \cdot t$ (J o kWh)</p>
                     <p className="text-xs mt-2 text-slate-500">1 kWh = $3.6 \cdot 10^6$ J</p>
                </div>

                <div className="border border-slate-300 rounded p-4 bg-white shadow-sm">
                    <h4 className="font-bold text-blue-800 border-b border-slate-200 pb-2 mb-3">Llei d'Ohm Generalitzada</h4>
                    <div className="mb-3 p-2 bg-yellow-50 rounded text-center">
                        {`$$ I = \\frac{\\sum E - \\sum E'}{\\sum R + \\sum r + \\sum r'} $$`}
                    </div>
                    <p className="text-sm"><strong>Generador:</strong> {`$V_{borns} = E - I \\cdot r$`}</p>
                    <p className="text-sm"><strong>Receptor:</strong> {`$V_{borns} = E' + I \\cdot r'$`}</p>
                    <p className="text-xs text-slate-500 mt-2">E: F. Electromotriu | E': F. Contraelectromotriu</p>
                </div>

                 <div className="border border-slate-300 rounded p-4 bg-white shadow-sm">
                    <h4 className="font-bold text-blue-800 border-b border-slate-200 pb-2 mb-3">Lleis de Kirchhoff</h4>
                    <p className="mb-2"><strong>1a Llei (Nusos):</strong></p>
                    {`$$ \\sum I_{entrades} = \\sum I_{sortides} $$`}
                    <p className="mt-2 mb-2"><strong>2a Llei (Malles):</strong></p>
                    {`$$ \\sum E = \\sum (I \\cdot R) $$`}
                </div>
            </div>

            {/* Box 2: Associacions i Màquines */}
            <div className="space-y-6 print:space-y-4">
                 <div className="border border-slate-300 rounded p-4 bg-white shadow-sm">
                    <h4 className="font-bold text-blue-800 border-b border-slate-200 pb-2 mb-3">Associació Sèrie</h4>
                    <p><strong>R. Equivalent:</strong> {`$R_T = \\sum R_i$`}</p>
                    <p className="mt-2"><strong>Propietats:</strong></p>
                    <ul className="list-disc list-inside text-sm pl-2">
                        <li>$I$ és constant en tot el circuit.</li>
                        <li>$V$ es reparteix ($V_T = \sum V_i$).</li>
                        <li>Generadors en sèrie: $E_T = \sum E$.</li>
                    </ul>
                </div>

                <div className="border border-slate-300 rounded p-4 bg-white shadow-sm">
                    <h4 className="font-bold text-blue-800 border-b border-slate-200 pb-2 mb-3">Associació Paral·lel</h4>
                    <p><strong>R. Equivalent:</strong> {`$\\frac{1}{R_T} = \\sum \\frac{1}{R_i}$`}</p>
                    <p className="text-xs text-slate-500 mb-2">2 Resistències: {`$R_T = \\frac{R_1 \\cdot R_2}{R_1 + R_2}$`}</p>
                    <p className="mt-2"><strong>Propietats:</strong></p>
                    <ul className="list-disc list-inside text-sm pl-2">
                        <li>$V$ és constant en totes les branques.</li>
                        <li>$I$ es reparteix ($I_T = \sum I_i$).</li>
                    </ul>
                </div>

                 <div className="border border-slate-300 rounded p-4 bg-white shadow-sm">
                    <h4 className="font-bold text-blue-800 border-b border-slate-200 pb-2 mb-3">Màquines Elèctriques</h4>
                    <p><strong>Rendiment ($\eta$):</strong></p>
                    {`$$ \\eta (\\%) = \\frac{P_{útil}}{P_{abs}} \\cdot 100 $$`}
                    <div className="mt-2 text-sm">
                        <p><strong>Generador:</strong> {`$P_{abs}$ mecànica $\\to$ $P_{útil}$ elèctrica`}</p>
                        <p><strong>Motor:</strong> {`$P_{abs}$ elèctrica $\\to$ $P_{útil}$ mecànica`}</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
);

// --- Layout & Main App ---

const Layout = ({ currentView, children, navigate }: { currentView: ViewState, children: React.ReactNode, navigate: (v: ViewState) => void }) => {
  return (
    <div className="container mx-auto p-4 sm:p-6 md:p-8 max-w-6xl">
        {/* Main Header */}
        <header className="bg-[#2156A0] text-white p-6 rounded-xl shadow-lg mb-8 no-print">
            <div className="flex justify-between items-start">
                <div>
                    <h1 className="text-3xl md:text-4xl font-bold cursor-pointer" onClick={() => navigate('home')}>Tecnologia i Enginyeria I</h1>
                    <p className="mt-2 text-blue-200">IES Quartó de Portmany - Departament de Tecnologia</p>
                </div>
                {currentView !== 'home' && (
                    <button onClick={() => navigate('home')} className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg backdrop-blur-sm transition-colors text-sm font-semibold">
                        &larr; Tornar a l'inici
                    </button>
                )}
            </div>
        </header>

        <main className="min-h-[60vh]">
            {children}
        </main>

        {/* Footer */}
        <footer className="text-center mt-16 py-8 border-t border-slate-200 text-sm text-slate-500 space-y-2 no-print">
            <p>&copy; 2025 Vicent Cardona. Departament de Tecnologia.</p>
            <div className="flex justify-center items-center gap-2">
                <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" className="text-blue-600 hover:underline">CC BY-NC-SA 4.0</a>
                <img src="https://licensebuttons.net/l/by-nc-sa/4.0/88x31.png" alt="CC License" className="h-8 opacity-80" />
            </div>
        </footer>
    </div>
  );
};

const App = () => {
    const [currentView, setCurrentView] = useState<ViewState>('home');

    // Effect to trigger KaTeX rendering after view changes
    useEffect(() => {
        // Ensure both renderMathInElement and katex are available
        if (window.renderMathInElement && window.katex) {
            try {
                window.renderMathInElement(document.body, {
                    delimiters: [
                        {left: '$$', right: '$$', display: true},
                        {left: '$', right: '$', display: false}
                    ],
                    // Fix: Suppress errors to prevent 'Cannot read properties of undefined (reading 'ParseError')'
                    // which happens when auto-render catches an error but fails to find katex global.
                    throwOnError: false
                });
            } catch (e) {
                console.error("KaTeX rendering error:", e);
            }
        }
    }, [currentView]);

    const renderContent = () => {
        switch (currentView) {
            case 'home': return <HomePage navigate={setCurrentView} />;
            case 'up1_notes': return <UP1Notes />;
            case 'up1_formulas': return <UP1Formulas />;
            case 'up2_notes': return <UP2Notes />;
            case 'up2_formulas': return <UP2Formulas />;
            default: return <HomePage navigate={setCurrentView} />;
        }
    };

    return (
        <Layout currentView={currentView} navigate={setCurrentView}>
            {renderContent()}
        </Layout>
    );
};

// Types augmentation for window to include renderMathInElement
declare global {
    interface Window {
        renderMathInElement: (element: HTMLElement, options: any) => void;
        katex: any;
    }
}

const root = createRoot(document.getElementById('root')!);
root.render(<App />);