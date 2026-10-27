import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PageHeader } from '../components/PageHeader';
import { ChevronDown } from 'lucide-react';

export const TrustGraphPage = () => {
  const { activeApp, showToast } = useApp();
  const [selectedFilter, setSelectedFilter] = useState('Faculty affiliation');
  const [hoveredNode, setHoveredNode] = useState(null);

  const handleNodeClick = (nodeName) => {
    setHoveredNode(nodeName);
    showToast(`Inspecting graph node: ${nodeName}`, 'info');
  };

  return (
    <div>
      <PageHeader
        category="EVIDENCE NETWORK · SYNTHETIC DATA DEMO"
        title="TrustGraph relationships"
        subtitle="Explore possible evidence connections. Connections are potential indicators requiring human review, never proof of fraud."
        badgeText="Human decision required"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Potential relationship map & Detail */}
        <div className="lg:col-span-2 space-y-6">
          {/* Card 1: Map */}
          <div className="bg-white rounded-xl border border-[rgba(25,21,78,0.08)] p-6 shadow-elevation-1">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <div>
                <h2 className="font-heading font-bold text-xl text-[#19154E]">Potential relationship map</h2>
                <p className="text-[12px] text-[#5B5E76] mt-0.5 font-sans">
                  Every relationship is a potential indicator requiring human review, never proof of fraud. Links are synthetic.
                </p>
              </div>

              <div className="relative self-start sm:self-auto">
                <select
                  value={selectedFilter}
                  onChange={(e) => setSelectedFilter(e.target.value)}
                  className="appearance-none px-3 py-1.5 pr-8 text-[12px] font-mono rounded-lg border border-[rgba(25,21,78,0.15)] bg-[#F8F9FD] text-[#19154E] focus:outline-none focus:border-[#1F8268] focus:bg-white transition-colors"
                >
                  <option value="Faculty affiliation">Faculty affiliation</option>
                  <option value="Photo lead">Photo lead</option>
                  <option value="All links">All links</option>
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-[#5B5E76] absolute right-2.5 top-2.5 pointer-events-none" />
              </div>
            </div>

            {/* Interactive Graph Visualizer Area matching reference */}
            <div className="relative w-full h-84 bg-[#F8F9FD] rounded-xl border border-[rgba(25,21,78,0.08)] overflow-hidden flex items-center justify-center p-4">
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                {/* Center to Top-Left (St. Joseph's to Prof. K. Sundaram) */}
                <line x1="50%" y1="50%" x2="25%" y2="28%" stroke="#1F8268" strokeOpacity="0.6" strokeWidth="2.5" strokeDasharray="5 5" className="animate-pulse" />
                {/* Prof. K. Sundaram to SSN */}
                <line x1="25%" y1="28%" x2="25%" y2="72%" stroke="#8800FF" strokeOpacity="0.4" strokeWidth="2.5" strokeDasharray="5 5" />
                {/* Center to Top (St. Joseph's to VLSI Bench A) */}
                <line x1="50%" y1="50%" x2="50%" y2="18%" stroke="#F56687" strokeOpacity="0.5" strokeWidth="2" strokeDasharray="4 4" />
                {/* Center to Top-Right (St. Joseph's to Prof. M. Radha) */}
                <line x1="50%" y1="50%" x2="75%" y2="28%" stroke="#1F8268" strokeOpacity="0.6" strokeWidth="2.5" strokeDasharray="5 5" className="animate-pulse" />
                {/* Prof. M. Radha to Rajalakshmi */}
                <line x1="75%" y1="28%" x2="77%" y2="72%" stroke="#8800FF" strokeOpacity="0.4" strokeWidth="2.5" strokeDasharray="5 5" />
                {/* Center to Bottom (St. Joseph's to Robotics Cell B) */}
                <line x1="50%" y1="50%" x2="50%" y2="82%" stroke="#F56687" strokeOpacity="0.5" strokeWidth="2" strokeDasharray="4 4" />
              </svg>

              {/* Node: Center Institution (St. Joseph's College of Engineering) */}
              <div
                onClick={() => handleNodeClick("St. Joseph's College of Engineering")}
                className="absolute z-10 w-28 h-28 rounded-full bg-[#1F8268] text-white flex flex-col items-center justify-center text-center p-2.5 shadow-elevation-2 cursor-pointer hover:scale-105 transition-all ring-4 ring-[#1F8268]/20"
                style={{ left: 'calc(50% - 56px)', top: 'calc(50% - 56px)' }}
              >
                <div className="font-heading text-[11px] font-extrabold leading-tight">St. Joseph's</div>
                <div className="font-heading text-[10px] font-semibold leading-tight opacity-95">Engineering</div>
                <div className="text-[8px] font-mono uppercase tracking-wider text-[#7DEDAA] mt-0.5 font-bold">OMR · CHENNAI</div>
              </div>

              {/* Node: Top-Left (Prof. K. Sundaram) */}
              <div
                onClick={() => handleNodeClick('Prof. K. Sundaram')}
                className="absolute z-10 w-16 h-16 rounded-full bg-[#FFFAEB] border border-[#FDD963] text-[#7D6B19] flex flex-col items-center justify-center text-center p-1 text-[9.5px] font-heading font-semibold shadow-2xs cursor-pointer hover:scale-105 transition-transform"
                style={{ left: 'calc(25% - 32px)', top: 'calc(28% - 32px)' }}
              >
                <div>Prof. K.</div>
                <div>Sundaram</div>
              </div>

              {/* Node: Bottom-Left (SSN College of Eng.) */}
              <div
                onClick={() => handleNodeClick('SSN College of Engineering')}
                className="absolute z-10 w-16 h-16 rounded-full bg-[#F6F4FF] border border-[#D5C2FD] text-[#5A19B5] flex flex-col items-center justify-center text-center p-1 text-[9.5px] font-heading font-semibold shadow-2xs cursor-pointer hover:scale-105 transition-transform"
                style={{ left: 'calc(25% - 32px)', top: 'calc(72% - 32px)' }}
              >
                <div>SSN</div>
                <div>College</div>
              </div>

              {/* Node: Top (VLSI Lab Bench A) */}
              <div
                onClick={() => handleNodeClick('VLSI Lab Bench A')}
                className="absolute z-10 w-14 h-14 rounded-full bg-[#FEECF0] border border-[#F56687] text-[#C41C48] flex flex-col items-center justify-center text-center p-1 text-[9px] font-heading font-semibold shadow-2xs cursor-pointer hover:scale-105 transition-transform"
                style={{ left: 'calc(50% - 28px)', top: 'calc(18% - 28px)' }}
              >
                <div>VLSI</div>
                <div>Bench A</div>
              </div>

              {/* Node: Top-Right (Prof. M. Radha) */}
              <div
                onClick={() => handleNodeClick('Prof. M. Radha')}
                className="absolute z-10 w-16 h-16 rounded-full bg-[#FFFAEB] border border-[#FDD963] text-[#7D6B19] flex flex-col items-center justify-center text-center p-1 text-[9.5px] font-heading font-semibold shadow-2xs cursor-pointer hover:scale-105 transition-transform"
                style={{ left: 'calc(75% - 32px)', top: 'calc(28% - 32px)' }}
              >
                <div>Prof. M.</div>
                <div>Radha</div>
              </div>

              {/* Node: Bottom-Right (Rajalakshmi Eng.) */}
              <div
                onClick={() => handleNodeClick('Rajalakshmi Engineering College')}
                className="absolute z-10 w-16 h-16 rounded-full bg-[#F6F4FF] border border-[#D5C2FD] text-[#5A19B5] flex flex-col items-center justify-center text-center p-1 text-[9.5px] font-heading font-semibold shadow-2xs cursor-pointer hover:scale-105 transition-transform"
                style={{ left: 'calc(77% - 32px)', top: 'calc(72% - 32px)' }}
              >
                <div>Rajalakshmi</div>
                <div>Eng.</div>
              </div>

              {/* Node: Bottom (Robotics Cell B) */}
              <div
                onClick={() => handleNodeClick('Robotics Cell B')}
                className="absolute z-10 w-14 h-14 rounded-full bg-[#FEECF0] border border-[#F56687] text-[#C41C48] flex flex-col items-center justify-center text-center p-1 text-[9px] font-heading font-semibold shadow-2xs cursor-pointer hover:scale-105 transition-transform"
                style={{ left: 'calc(50% - 28px)', top: 'calc(82% - 28px)' }}
              >
                <div>Robotics</div>
                <div>Cell B</div>
              </div>
            </div>

            {/* Legend matching reference screenshot */}
            <div className="flex flex-wrap items-center justify-center gap-5 mt-4 pt-3 border-t border-[rgba(25,21,78,0.06)] text-[11px] text-[#5B5E76]">
              <div className="flex items-center space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#1F8268]" />
                <span className="font-heading font-semibold">Selected institution</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FFFAEB] border border-[#FDD963]" />
                <span className="font-heading font-semibold">Faculty lead</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#F6F4FF] border border-[#D5C2FD]" />
                <span className="font-heading font-semibold">Related institution</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FEECF0] border border-[#F56687]" />
                <span className="font-heading font-semibold">Photo lead</span>
              </div>
            </div>
          </div>

          {/* Card 2: Relationship detail */}
          <div className="bg-white rounded-xl border border-[rgba(25,21,78,0.08)] p-6 shadow-elevation-1">
            <h3 className="font-heading font-bold text-lg text-[#19154E]">Relationship detail</h3>
            <p className="text-[12px] text-[#5B5E76] mt-0.5 mb-4">
              Lead summary · requires manual corroboration
            </p>

            <div className="divide-y divide-[rgba(25,21,78,0.06)]">
              <div className="py-3 flex items-center justify-between text-[13px]">
                <span className="text-[#5B5E76]">Selected institution</span>
                <span className="font-heading font-bold text-[#19154E]">{activeApp.name}</span>
              </div>

              <div className="py-3 flex items-center justify-between text-[13px]">
                <span className="text-[#5B5E76]">Potential affiliation indicators</span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-[#FFFAEB] text-[#7D6B19] border border-[#FDD963]/60 font-semibold">
                  5 seeded overall
                </span>
              </div>

              <div className="py-3 flex items-center justify-between text-[13px]">
                <span className="text-[#5B5E76]">Potential reused-photo scenarios</span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-[#FFFAEB] text-[#7D6B19] border border-[#FDD963]/60 font-semibold">
                  3 seeded overall
                </span>
              </div>

              <div className="py-3 flex items-center justify-between text-[13px]">
                <span className="text-[#5B5E76]">Source corroboration</span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-[#F8F9FD] text-[#5B5E76] border border-[rgba(25,21,78,0.1)]">
                  Source Unavailable
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right 1 Col: What a relationship means & Synthetic graph inventory */}
        <div className="space-y-6">
          {/* Card 1: What a relationship means */}
          <div className="bg-white rounded-xl border border-[rgba(25,21,78,0.08)] p-6 shadow-elevation-1">
            <h3 className="font-heading font-bold text-lg text-[#19154E] mb-3">What a relationship means</h3>

            {/* Amber callout */}
            <div className="bg-[#FFFAEB] border-l-4 border-[#FDD963] p-3.5 rounded-r-lg text-[11px] leading-relaxed text-[#7D6B19] mb-5">
              Each edge is a potential indicator requiring human review, never proof of fraud. Shared staff, vendors, buildings and image reuse may have legitimate explanations.
            </div>

            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-2.5 h-2.5 rounded-full border-2 border-[#1F8268] bg-[#EAF8F4] mt-1 flex-shrink-0" />
                <div>
                  <div className="text-[10px] font-mono tracking-wider uppercase text-[#1F8268] font-bold">
                    POTENTIAL FACULTY OVERLAP
                  </div>
                  <div className="text-[12px] text-[#5B5E76] mt-0.5 leading-relaxed">
                    Same name / affiliation text in seeded synthetic records. Identity has not been independently authenticated.
                  </div>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-2.5 h-2.5 rounded-full border-2 border-[#1F8268] bg-[#EAF8F4] mt-1 flex-shrink-0" />
                <div>
                  <div className="text-[10px] font-mono tracking-wider uppercase text-[#1F8268] font-bold">
                    SIMILAR LABORATORY LAYOUT
                  </div>
                  <div className="text-[12px] text-[#5B5E76] mt-0.5 leading-relaxed">
                    Similar room arrangements can reflect a common standards-based design or supplier. Neutral hard negative included.
                  </div>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-2.5 h-2.5 rounded-full border-2 border-[#1F8268] bg-[#EAF8F4] mt-1 flex-shrink-0" />
                <div>
                  <div className="text-[10px] font-mono tracking-wider uppercase text-[#1F8268] font-bold">
                    VISITING FACULTY
                  </div>
                  <div className="text-[12px] text-[#5B5E76] mt-0.5 leading-relaxed">
                    Part-time or visiting appointment can explain overlapping affiliations. Neutral hard negative included.
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Synthetic graph inventory */}
          <div className="bg-white rounded-xl border border-[rgba(25,21,78,0.08)] p-6 shadow-elevation-1">
            <h3 className="font-heading font-bold text-lg text-[#19154E]">Synthetic graph inventory</h3>

            <div className="flex items-baseline space-x-2 mt-2 mb-4">
              <span className="font-heading font-extrabold text-4xl text-[#19154E]">50</span>
              <span className="text-[11px] font-mono text-[#5B5E76] uppercase font-bold">INSTITUTIONS</span>
            </div>

            <div className="divide-y divide-[rgba(25,21,78,0.06)]">
              <div className="py-2.5 flex items-center justify-between text-[13px]">
                <span className="text-[#5B5E76]">Faculty overlap leads</span>
                <span className="font-mono font-bold text-[#19154E]">5</span>
              </div>
              <div className="py-2.5 flex items-center justify-between text-[13px]">
                <span className="text-[#5B5E76]">Reused-photo scenarios</span>
                <span className="font-mono font-bold text-[#19154E]">3</span>
              </div>
              <div className="py-2.5 flex items-center justify-between text-[13px]">
                <span className="text-[#5B5E76]">Historical claim changes</span>
                <span className="font-mono font-bold text-[#19154E]">2</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
