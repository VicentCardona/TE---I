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
  <h3 className="text-xl font-semibold text-[#2156A0] pt-2">{children}</h3>
);

const FormulaBox = ({ title, children }: { title?: string, children: React.ReactNode }) => (
  <div className="bg-slate-100 p-4 rounded-lg mt-2 mb-4 border-l-4 border-blue-500">
    {title && <p className="font-semibold text-slate-700 mb-2">{title}</p>}
    <div className="overflow-x-auto">
      {children}
    </div>
  </div>
);

const KatexBlock = ({ expression, display = true }: { expression: string, display?: boolean }) => {
  return <span dangerouslySetInnerHTML={{ __html: display ? `$$${expression}$$` : `$${expression}$` }} />;
};

const NavButton = ({ onClick, children, primary = false }: { onClick: () => void, children: React.ReactNode, primary?: boolean }) => (
  <button 
    onClick={onClick}
    className={`text-sm font-semibold px-4 py-2 rounded-full transition-colors ${
      primary 
        ? 'bg-[#2156A0] text-white hover:bg-blue-800' 
        : 'bg-white border border-[#2156A0] text-[#2156A0] hover:bg-blue-50'
    }`}
  >
    {children}
  </button>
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
                    <h3 className="text-xl font-semibold text-[#2156A0] mb-2">UP 2: Anàlisi de Circuits de CC</h3>
                    <p className="text-slate-600 mb-4 text-sm">Aplicació de les lleis fonamentals de l'electrocinètica (Ohm, Kirchhoff) per a l'anàlisi i resolució de circuits de Corrent Continu.</p>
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
            <p className="mt-2 text-yellow-100">Anàlisi de circuits elèctrics, lleis fonamentals i magnituds.</p>
        </div>

        <section>
            <SectionTitle color="text-[#EAB308]">1. La Naturalesa de l'Electricitat</SectionTitle>
            <p>El corrent elèctric és el <strong>flux ordenat d'electrons</strong> a través d'un material conductor. Per tal que hi hagi circulació, necessitem un circuit tancat i una diferència de potencial (voltatge) que empenyi els electrons.</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                <div className="bg-white p-4 rounded shadow border-t-4 border-yellow-400">
                    <h4 className="font-bold text-lg mb-2">Voltatge (V)</h4>
                    <p className="text-sm text-slate-600">L'energia que impulsa els electrons. També anomenat Tensió o Diferència de Potencial.</p>
                    <p className="font-bold mt-2">Unitat: Volt (V)</p>
                </div>
                <div className="bg-white p-4 rounded shadow border-t-4 border-yellow-400">
                    <h4 className="font-bold text-lg mb-2">Intensitat (I)</h4>
                    <p className="text-sm text-slate-600">La quantitat d'electrons que passen per un punt en un segon.</p>
                    <p className="font-bold mt-2">Unitat: Amper (A)</p>
                </div>
                <div className="bg-white p-4 rounded shadow border-t-4 border-yellow-400">
                    <h4 className="font-bold text-lg mb-2">Resistència (R)</h4>
                    <p className="text-sm text-slate-600">L'oposició que presenta un material al pas del corrent.</p>
                    <p className="font-bold mt-2">Unitat: Ohm ($\Omega$)</p>
                </div>
            </div>
        </section>

        <section>
            <SectionTitle color="text-[#EAB308]">2. Llei d'Ohm</SectionTitle>
            <p className="mb-4">La llei fonamental que relaciona les tres magnituds bàsiques. Estableix que la intensitat és directament proporcional al voltatge i inversament proporcional a la resistència.</p>
            <FormulaBox title="Fórmula Fonamental">
                $$ V = I \cdot R $$
                <div className="flex gap-8 mt-4 text-sm text-slate-700 justify-center">
                    <span>{`$I = \\frac{V}{R}$`}</span>
                    <span>{`$R = \\frac{V}{I}$`}</span>
                </div>
            </FormulaBox>
        </section>

        <section>
            <SectionTitle color="text-[#EAB308]">3. Resistència d'un Conductor</SectionTitle>
            <p>La resistència d'un cable depèn del seu material ($\rho$), la seva longitud ($L$) i la seva secció ($S$).</p>
            <FormulaBox>
                {`$$ R = \\rho \\cdot \\frac{L}{S} $$`}
                <p className="text-sm text-slate-600 mt-2">
                    $\rho$: Resistivitat del material ($\Omega \cdot mm^2 / m$)<br/>
                    $L$: Longitud (m)<br/>
                    $S$: Secció ($mm^2$)
                </p>
            </FormulaBox>
        </section>

        <section>
            <SectionTitle color="text-[#EAB308]">4. Potència i Energia</SectionTitle>
            <SubTitle>Potència Elèctrica ($P$)</SubTitle>
            <p>L'energia consumida per unitat de temps. En components resistius, es dissipa en forma de calor (Efecte Joule).</p>
            <FormulaBox>
                {`$$ P = V \\cdot I = I^2 \\cdot R = \\frac{V^2}{R} $$`}
                <p className="text-sm text-slate-600 mt-1">Unitat: Watt (W)</p>
            </FormulaBox>

            <SubTitle>Energia ($E$)</SubTitle>
            <FormulaBox>
                $$ E = P \cdot t $$
                <p className="text-sm text-slate-600 mt-1">Unitats: Joule (J) o Kilowatt-hora (kWh)</p>
            </FormulaBox>
            <div className="bg-yellow-50 p-4 rounded border border-yellow-200">
                <p className="font-bold text-sm">Càlcul de Cost:</p>
                <p>Cost = Energia (kWh) $\times$ Preu (€/kWh)</p>
            </div>
        </section>

        <section>
            <SectionTitle color="text-[#EAB308]">5. Associació de Resistències</SectionTitle>
            <div className="grid md:grid-cols-2 gap-8">
                <div>
                    <h3 className="font-bold text-lg text-[#2156A0] mb-2">Circuit Sèrie</h3>
                    <p className="text-sm mb-2 text-slate-600">Els components estan un darrere l'altre. La intensitat és la mateixa per a tots.</p>
                    <FormulaBox>
                        {`$$ R_{eq} = R_1 + R_2 + R_3... $$`}
                        $$ I_T = I_1 = I_2 $$
                        $$ V_T = V_1 + V_2 + ... $$
                    </FormulaBox>
                </div>
                <div>
                    <h3 className="font-bold text-lg text-[#2156A0] mb-2">Circuit Paral·lel</h3>
                    <p className="text-sm mb-2 text-slate-600">Els components estan connectats als mateixos punts. El voltatge és el mateix per a tots.</p>
                    <FormulaBox>
                        {`$$ \\frac{1}{R_{eq}} = \\frac{1}{R_1} + \\frac{1}{R_2} + ... $$`}
                         $$ V_T = V_1 = V_2 $$
                         $$ I_T = I_1 + I_2 + ... $$
                    </FormulaBox>
                </div>
            </div>
        </section>
    </div>
);

const UP2Formulas = () => (
    <div className="space-y-6">
        <div className="bg-[#EAB308] text-white p-4 rounded-xl shadow-md mb-6 flex justify-between items-center print:hidden">
            <div>
                <h1 className="text-xl font-bold">Formulari Examen - UP 2</h1>
                <p className="text-yellow-100 text-sm">Recull de fórmules d'Electricitat i Corrent Continu.</p>
            </div>
             <PrintButton />
        </div>
        
        <div className="print-only mb-6 border-b border-black pb-4">
             <h1 className="text-2xl font-bold">Formulari Tecnologia i Enginyeria I - UP 2</h1>
             <p className="text-lg mt-4">Nom i Cognoms: _________________________________________________</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 print:grid-cols-2 print:gap-4 print:text-sm">
             
             {/* Box 1 */}
             <div className="space-y-6 print:space-y-4">
                 <div className="border border-slate-300 rounded p-4 bg-white shadow-sm">
                    <h4 className="font-bold text-blue-800 border-b border-slate-200 pb-2 mb-3">Llei d'Ohm i Resistència</h4>
                    <div className="mb-4">
                        <p className="font-semibold text-center mb-2 text-lg">$V = I \cdot R$</p>
                        <div className="flex justify-around text-sm">
                            <span>{`$I = \\frac{V}{R}$`}</span>
                            <span>{`$R = \\frac{V}{I}$`}</span>
                        </div>
                    </div>
                    <p className="mt-4"><strong>Llei de Pouillet:</strong> {`$R = \\rho \\cdot \\frac{L}{S}$`}</p>
                    <p className="text-xs text-slate-500 mt-1">($L$ en metres, $S$ en $mm^2$, $\rho$ en $\Omega \cdot mm^2 / m$)</p>
                </div>

                 <div className="border border-slate-300 rounded p-4 bg-white shadow-sm">
                    <h4 className="font-bold text-blue-800 border-b border-slate-200 pb-2 mb-3">Potència i Energia</h4>
                    <p><strong>Potència:</strong> $P = V \cdot I$</p>
                    <p className="ml-4 text-slate-600 text-sm">Altres formes: {`$P = I^2 \\cdot R = \\frac{V^2}{R}$`}</p>
                    <p className="mt-2"><strong>Energia:</strong> $E = P \cdot t$</p>
                    <p><strong>Efecte Joule (Calor):</strong> $Q = I^2 \cdot R \cdot t$ (Joules)</p>
                    <p className="mt-2 text-sm"><strong>1 kWh</strong> = $3.6 \times 10^6$ J</p>
                </div>
            </div>

            {/* Box 2 */}
            <div className="space-y-6 print:space-y-4">
                 <div className="border border-slate-300 rounded p-4 bg-white shadow-sm">
                    <h4 className="font-bold text-blue-800 border-b border-slate-200 pb-2 mb-3">Associació Sèrie</h4>
                    <p className="mb-2"><strong>Resistència Total:</strong></p>
                    $$ R_T = R_1 + R_2 + R_3 + \dots $$
                    <p className="mt-2"><strong>Propietats:</strong></p>
                    <ul className="list-disc list-inside text-sm space-y-1">
                        <li>$I_T = I_1 = I_2 = \dots$ (Constant)</li>
                        <li>$V_T = V_1 + V_2 + \dots$ (Es reparteix)</li>
                    </ul>
                </div>

                <div className="border border-slate-300 rounded p-4 bg-white shadow-sm">
                    <h4 className="font-bold text-blue-800 border-b border-slate-200 pb-2 mb-3">Associació Paral·lel</h4>
                    <p className="mb-2"><strong>Resistència Total:</strong></p>
                    {`$$ \\frac{1}{R_T} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\dots $$`}
                    <p className="text-xs text-slate-500 mb-2">Per a 2 resistències: {`$R_T = \\frac{R_1 \\cdot R_2}{R_1 + R_2}$`}</p>
                    <p><strong>Propietats:</strong></p>
                    <ul className="list-disc list-inside text-sm space-y-1">
                        <li>$V_T = V_1 = V_2 = \dots$ (Constant)</li>
                        <li>$I_T = I_1 + I_2 + \dots$ (Es reparteix)</li>
                    </ul>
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