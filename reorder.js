const fs = require('fs');
const file = 'src/pages/Platforms.tsx';
let content = fs.readFileSync(file, 'utf8');

// Find sections
const heroEndMarker = '      </section>\n\n      {/* 1.5 CLIENTS SECTION */}';
const clientsStartStr = '      {/* 1.5 CLIENTS SECTION */}';
const clientsEndStr = '      {/* 2. WORKS WITH YOUR EXISTING SYSTEMS */}';

const impactStartStr = '      {/* 3. MEASURABLE BUSINESS IMPACT */}';
const impactEndStr = '      {/* 4. WHY CHOOSE LOGICOPILOT? & SOLUTION MODULES */}';

let impactStartIdx = content.indexOf(impactStartStr);
let impactEndIdx = content.indexOf(impactEndStr);

if (impactStartIdx === -1 || impactEndIdx === -1) {
  console.log("Could not find impact section");
  process.exit(1);
}

// Extract impact section
const impactSection = content.substring(impactStartIdx, impactEndIdx);

// Remove impact section from its current place
content = content.substring(0, impactStartIdx) + content.substring(impactEndIdx);

// Find where to insert it (before clients section)
let clientsStartIdx = content.indexOf(clientsStartStr);
if (clientsStartIdx === -1) {
  console.log("Could not find clients section");
  process.exit(1);
}

// Insert impact section
content = content.substring(0, clientsStartIdx) + impactSection + content.substring(clientsStartIdx);

// Now update the clients section
const oldClientsInner = `<div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
            <img src={dhiCreativeLogo} alt="Dhi Creative" className="h-8 md:h-12 object-contain" />
            <img src={kssRoadwaysLogo} alt="KSS Roadways" className="h-10 md:h-14 object-contain" />
            
            {/* Text placeholders to fill out the logo banner */}
            <div className="font-black text-xl md:text-2xl tracking-tighter flex items-center gap-1">
              <span className="text-[#3c59e7]">Nexus</span>Logistics
            </div>
            <div className="font-extrabold text-lg md:text-xl text-slate-800">
              GlobalFreight
            </div>
          </div>`;

const newClientsInner = `<div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
            <a href="https://www.kssroadways.com/" target="_blank" rel="noopener noreferrer" className="transition-transform hover:scale-105">
              <img src={kssRoadwaysLogo} alt="KSS Roadways" className="h-10 md:h-14 object-contain" />
            </a>
            
            <a href="https://www.ntaindia.net/" target="_blank" rel="noopener noreferrer" className="font-black text-2xl md:text-3xl tracking-tighter text-[#6ccde3] hover:text-[#4bbde3] transition-all hover:scale-105">
              NTA
            </a>
            
            <a href="http://www.4slogistics.com/" target="_blank" rel="noopener noreferrer" className="font-extrabold text-xl md:text-2xl text-[#f37021] hover:text-[#d36011] transition-all hover:scale-105 flex items-center gap-1">
              <span className="text-3xl font-black">4S</span> Logisticsolutions
            </a>
          </div>`;

content = content.replace(oldClientsInner, newClientsInner);

fs.writeFileSync(file, content);
console.log("Done");
