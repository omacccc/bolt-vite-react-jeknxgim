import React, { useState, useEffect, useRef } from 'react';
import { Zap, Copy, RefreshCw, Download, Image as ImageIcon, AlertCircle, ExternalLink, Edit3, Dices } from 'lucide-react';

// --- 1. 諷刺模板庫 (維持 100+ 組) ---
const templates = [
// === GROUP 1: 經典與市場 ===
{ setup: `They said "we're building in silence"...`, punchline: `Silence is usually what happens right after a rug pull.` },
{ setup: `{c} said "I need to focus on the charts"...`, punchline: `then spent 4 hours watching {t} go sideways.` },
{ setup: `{c} bought {t} in '21 for 50 ETH...`, punchline: `Congrats on the 0.05 ETH floor, legend.` },
{ setup: `The project said "wen utility?" for {t}...`, punchline: `The utility was a discount code for their *next* failed mint.` },
{ setup: `{c} opened a 100x leverage long on {t}.`, punchline: `Liquidation email arrived faster than Uber Eats.` },
{ setup: `I asked {c} about their {t} portfolio.`, punchline: `They cried and sent me a McDonald's application.` },
{ setup: `{c} calls {t} a "long term hold".`, punchline: `Translation: They are down 90% and cannot sell.` },
{ setup: `{c} drew a triangle on the chart and yelled "BREAKOUT!"`, punchline: `It broke out alright... straight to zero.` },
{ setup: `{c} says "buy the dip" on {t}.`, punchline: `Bro, that's not a dip, that's a cliff.` },
{ setup: `Checking the chart for {t} every 5 minutes.`, punchline: `It won't make the candles go up, {c}.` },
{ setup: `{c} is waiting for "Altcoin Season".`, punchline: `Skeleton_waiting_on_bench.jpg` },
{ setup: `{c} analyzed the tokenomics of {t}.`, punchline: `Conclusion: It's a Ponzi with extra steps.` },
{ setup: `The VC unlocked their tokens for {t}.`, punchline: `Look out below!` },
{ setup: `{c} thinks {t} will flip Bitcoin.`, punchline: `Delusion is a hell of a drug.` },

// === GROUP 2: NFT 與 社群 ===
{ setup: `{c} changed their PFP to {t}.`, punchline: `Now everyone knows who to use as exit liquidity.` },
{ setup: `{c} claims the {t} community is "family".`, punchline: `A dysfunctional family that constantly asks for money.` },
{ setup: `They promised a "Play-to-Earn" game for {t}.`, punchline: `The only game {c} is playing is "Hide from Landlord".` },
{ setup: `{c} grinded Discord for 3 months for a {t} whitelist.`, punchline: `Minted for 0.2 ETH, current floor is a ham sandwich.` },
{ setup: `The roadmap for {t} said "Phase 1: Launch".`, punchline: `Phase 2 was "Delete Twitter and disappear".` },
{ setup: `I asked {c} why they hold {t}.`, punchline: `They mumbled something about "vibes" and started crying.` },
{ setup: `{c} bought the top of {t}.`, punchline: `A masterclass in "Buy High, Sell Low".` },
{ setup: `The floor price of {t} moved up by 0.01 ETH.`, punchline: `{c} is already looking at Lambos online.` },
{ setup: `{c} got a tattoo of the {t} logo.`, punchline: `That's going to be an awkward conversation in 5 years.` },
{ setup: `They launched a DAO for {t}.`, punchline: `Now we can vote on how to lose money together.` },

// === GROUP 3: 項目方與 KOL ===
{ setup: `{c} tweeted "Huge announcement coming" for {t}.`, punchline: `The announcement was an announcement of an announcement.` },
{ setup: `{c} deleted their bullish tweets about {t}.`, punchline: `Ah, the classic "Rug & Scrub" strategy.` },
{ setup: `I asked the founder about the {t} treasury funds.`, punchline: `I was banned from the Discord in 3 seconds.` },
{ setup: `{c} posted a photo of a rented Lambo.`, punchline: `Trying to pump {t} so they can pay the daily rental fee.` },
{ setup: `{c} put "Web3 Visionary" in their bio.`, punchline: `Technically gambling is a vision, I guess.` },
{ setup: `{c} says they are "in it for the tech".`, punchline: `Funny, I've never seen someone check floor price for "tech".` },
{ setup: `The dev for {t} is "doxxed".`, punchline: `Yeah, doxxed as a 15-year-old in his mom's basement.` },
{ setup: `{c} promised a "community wallet" for {t}.`, punchline: `It's actually just their personal hot wallet.` },

// === GROUP 4: DeFi 與 鏈上操作 ===
{ setup: `{c} is bridging assets to a new L2 chain.`, punchline: `And... it's gone. Another bridge hack.` },
{ setup: `{c} is yield farming {t} with 10,000% APY.`, punchline: `The token price drops 99% daily, but hey, high APY!` },
{ setup: `Gas fees were $50 to mint {t}.`, punchline: `The NFT is now worth $3. Great investment.` },
{ setup: `{c} revoked permissions for {t} contract.`, punchline: `A bit too late, the wallet is already drained.` },
{ setup: `{c} sent ETH to the wrong address.`, punchline: `Donation to the void completed.` },
{ setup: `Stablecoin {t} just de-pegged.`, punchline: `It's now a "stable-ish" coin.` },
{ setup: `{c} is "bullish" on the metaverse.`, punchline: `Nobody tell them the active user count is 12.` },

// === GROUP 5: 生活與其他 ===
{ setup: `{c} told their grandma to buy {t}.`, punchline: `Inheritance: Cancelled.` },
{ setup: `My date asked what I do for a living.`, punchline: `I said "I trade {t}" and they left immediately.` },
{ setup: `{c} calls themselves a "Risk Manager".`, punchline: `Proceeds to put 100% of net worth into {t}.` },
{ setup: `The SEC is looking into {t}.`, punchline: `{c} is suddenly a sovereign citizen.` },
{ setup: `{c} lost their seed phrase for {t}.`, punchline: `The most forced "diamond hands" in history.` },
{ setup: `I showed {c} the whitepaper for {t}.`, punchline: `It was literally copy-pasted from Wikipedia.` },
{ setup: `{c} says {t} is the "Ethereum Killer".`, punchline: `The only thing it's killing is your portfolio.` },
{ setup: `Just got an airdrop for {t}!`, punchline: `It's worth $0.04 and costs $5 to claim.` },
{ setup: `{c} uses "GM" in real life conversations.`, punchline: `Please stop, you're scaring the hoes.` },
{ setup: `The Discord for {t} got hacked.`, punchline: `Don't click the link... too late, {c} clicked it.` },
{ setup: `{c} is writing a thread on "Market Cycles".`, punchline: `Bro, you've been trading for 3 weeks.` },
{ setup: `They are launching a physical store for {t}.`, punchline: `It will be empty, just like their roadmap.` },
{ setup: `{c} minted a derivative of a derivative.`, punchline: `Innovation is truly dead.` },
{ setup: `Looking for a job in Web3.`, punchline: `Requirements: Experience in getting rugged.` },
{ setup: `{c} says "WAGMI" unironically.`, punchline: `Narrator: "They did not make it."` },
{ setup: `The "audit" for {t} was done by a guy named Dave.`, punchline: `Dave is also the lead developer.` },
{ setup: `{c} thinks the bear market is over.`, punchline: `Sweet summer child.` },
{ setup: `Checking {t} price during a funeral.`, punchline: `Respect the dead, and your dead bag.` },
{ setup: `{c} calls a 5% pump "generational wealth".`, punchline: `Calm down, that's barely lunch money.` },
{ setup: `The liquidity for {t} is locked for 1 week.`, punchline: `Very reassuring.` },

// === GROUP 6: 更多短句 ===
{ setup: `{c} is an "Advisor" for {t}.`, punchline: `They advised selling the bottom.` },
{ setup: `Wen Binance listing for {t}?`, punchline: `Never.` },
{ setup: `{c} is bullish on "Social Fi".`, punchline: `So, Twitter but you pay to tweet?` },
{ setup: `The floor is thin on {t}.`, punchline: `Thinner than {c}'s patience.` },
{ setup: `{c} swept the floor of {t}.`, punchline: `Congratulations on owning 10 JPEGs nobody wants.` },
{ setup: `Influencers are shilling {t} again.`, punchline: `Time to short.` },
{ setup: `{c} says this is a "reaccumulation phase".`, punchline: `It's a distribution phase, buddy.` },
{ setup: `My portfolio is 90% {t}.`, punchline: `My therapist is on speed dial.` },
{ setup: `{c} quit their job to trade full time.`, punchline: `They will be back at Wendy's in a month.` },
{ setup: `Mint price: Free.`, punchline: `Cost: Your dignity.` },
{ setup: `{c} got rekt by a sniper bot.`, punchline: `Human < Machine.` },
{ setup: `Is {t} dead?`, punchline: `It was never alive.` },
{ setup: `{c} loves the art of {t}.`, punchline: `Lies. You love the potential pump.` },
{ setup: `Holding {t} until $1.`, punchline: `Current price: $0.000001.` },
{ setup: `{c} uses technical analysis on meme coins.`, punchline: `Astrology for men.` },
{ setup: `The chart of {t} looks like a rug.`, punchline: `If it looks like a duck and quacks like a duck...` },
{ setup: `{c} is a "Community Manager".`, punchline: `Glorified babysitter for degens.` },
{ setup: `Why is {t} dumping?`, punchline: `Because more sellers than buyers. Simple.` },
{ setup: `{c} bought the dip, but it kept dipping.`, punchline: `Catching knives is a dangerous sport.` },
{ setup: `Layer 3 solutions for {t}.`, punchline: `Solutions looking for problems.` },
{ setup: `{c} is "building a brand".`, punchline: `With a stolen logo?` },
{ setup: `Wen marketing for {t}?`, punchline: `The marketing budget was spent on partying.` },
{ setup: `{c} thinks the charts lie.`, punchline: `The blockchain doesn't lie.` },
{ setup: `Just one more 100x and I'm out.`, punchline: `Famous last words.` },
{ setup: `{c} is exploring "Real World Assets".`, punchline: `Like... touching grass?` }
];

const randomCharacters = ["The Dev", "My Ex", "A Maximalist", "The Founder", "My Uber driver", "Gary Gensler", "Satoshi", "A VC Intern", "The Discord Mod", "The Intern", "A Moonboy"];
const randomTopics = ["Pepe", "that rock", "Solana", "Gen 1 PFP", "gas fees", "LUNA 2.0", "Algorithmic Stablecoin", "Virtual Land", "Airdrop tokens", "ETH", "Layer Zero", "Ordinals"];

// --- 2. 角色與配色設定區 ---
const charactersData = [
{ id: 'char1', name: 'Pink Girl', color: '#F4C3CC', src: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop' },
{ id: 'char2', name: 'Green Jacket', color: '#A7D7C5', src: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=1000&auto=format&fit=crop' },
{ id: 'char3', name: 'Blue Hoodie', color: '#AEC6CF', src: 'https://images.unsplash.com/photo-1636955860106-9eb89e576026?q=80&w=1000&auto=format&fit=crop' },
{ id: 'char4', name: 'Yellow Suit', color: '#FDFD96', src: 'https://via.placeholder.com/800x800.png?text=Char+4' },
{ id: 'char5', name: 'Purple Goth', color: '#B39EB5', src: 'https://via.placeholder.com/800x800.png?text=Char+5' },
{ id: 'char6', name: 'Red Cap', color: '#FF6961', src: 'https://via.placeholder.com/800x800.png?text=Char+6' },
{ id: 'char7', name: 'Grey Suit', color: '#CFCFC4', src: 'https://via.placeholder.com/800x800.png?text=Char+7' },
{ id: 'char8', name: 'Orange Sunglasses', color: '#FFB347', src: 'https://via.placeholder.com/800x800.png?text=Char+8' },
];

const LOGO_URL = "https://via.placeholder.com/150x80/000000/FFFFFF?text=MEAN+KREW"; 

const FOOTER_LOGO_URL = ""; 

// --- Canvas Helper Functions ---
const drawRoundedRect = (ctx, x, y, width, height, radius) => {
ctx.beginPath();
ctx.moveTo(x + radius, y);
ctx.lineTo(x + width - radius, y);
ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
ctx.lineTo(x + width, y + height - radius);
ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
ctx.lineTo(x + radius, y + height);
ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
ctx.lineTo(x, y + radius);
ctx.quadraticCurveTo(x, y, x + radius, y);
ctx.closePath();
};

const wrapText = (ctx, text, x, y, maxWidth, lineHeight) => {
const words = text.split(' ');
let line = '';
let currentY = y;

for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + ' ';
    const metrics = ctx.measureText(testLine);
    const testWidth = metrics.width;
    if (testWidth > maxWidth && n > 0) {
    ctx.fillText(line, x, currentY);
    line = words[n] + ' ';
    currentY += lineHeight;
    } else {
    line = testLine;
    }
}
ctx.fillText(line, x, currentY);
return currentY + lineHeight; 
};

export default function MeanKrew() {
// State for inputs
const [mode, setMode] = useState('auto'); // 'auto' or 'custom'
const [characterText, setCharacterText] = useState("The Dev");
const [topicText, setTopicText] = useState("memecoins");

// State for custom input
const [customSetup, setCustomSetup] = useState("");
const [customPunchline, setCustomPunchline] = useState("");

const [generatedQuote, setGeneratedQuote] = useState(null);
const [activeCharacter, setActiveCharacter] = useState(null);
const [isAnimating, setIsAnimating] = useState(false);
const [isDownloading, setIsDownloading] = useState(false);
const [downloadError, setDownloadError] = useState("");

const previewRef = useRef(null);

useEffect(() => {
    generateContent();
}, []);

const generateContent = () => {
    setIsAnimating(true);
    setDownloadError(""); 
    
    // 1. 隨機選一個角色配置 (無論是自動還是自定義模式，都隨機換圖)
    const randomCharConfig = charactersData[Math.floor(Math.random() * charactersData.length)];
    
    let setup, punchline;

    if (mode === 'auto') {
        // 自動模式：使用模板
        const template = templates[Math.floor(Math.random() * templates.length)];
        const finalCharName = characterText || "Someone";
        const finalTopic = topicText || "something";
        
        setup = template.setup.replace(/{c}/g, finalCharName).replace(/{t}/g, finalTopic);
        punchline = template.punchline.replace(/{c}/g, finalCharName).replace(/{t}/g, finalTopic);
    } else {
        // 自定義模式：使用使用者輸入的文字
        // 如果空白，給一個預設提示
        setup = customSetup || "Click to edit top text...";
        punchline = customPunchline || "Click to edit bottom text...";
    }

    setTimeout(() => {
    setGeneratedQuote({ setup, punchline });
    setActiveCharacter(randomCharConfig);
    setIsAnimating(false);
    
    if (window.innerWidth < 1024 && previewRef.current) {
        setTimeout(() => {
            previewRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
    }
    }, 300);
};

const randomizeInputs = () => {
    if (mode === 'auto') {
        setCharacterText(randomCharacters[Math.floor(Math.random() * randomCharacters.length)]);
        setTopicText(randomTopics[Math.floor(Math.random() * randomTopics.length)]);
    } else {
        // 自定義模式下，也許隨機填入一些範例文字？或者保持空白？
        // 這裡簡單給一點靈感
        const template = templates[Math.floor(Math.random() * templates.length)];
        setCustomSetup(template.setup.replace(/{c}/g, "Someone").replace(/{t}/g, "something"));
        setCustomPunchline(template.punchline.replace(/{c}/g, "Someone").replace(/{t}/g, "something"));
    }
};

// --- 下載邏輯 ---
const handleDownloadImage = async () => {
    if (!generatedQuote || !activeCharacter) return;
    setIsDownloading(true);
    setDownloadError("");

    try {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const size = 1080; 
    canvas.width = size;
    canvas.height = size;

    // 1. 背景
    ctx.fillStyle = activeCharacter.color;
    ctx.fillRect(0, 0, size, size);

    // 2. 繪製角色圖片
    let charImgValid = false;
    const charImg = new Image();
    charImg.crossOrigin = "Anonymous"; 
    const timestamp = new Date().getTime();
    const charSrc = activeCharacter.src.includes('?') 
        ? `${activeCharacter.src}&t=${timestamp}` 
        : `${activeCharacter.src}?t=${timestamp}`;
    charImg.src = charSrc;
    
    try {
        await new Promise((resolve, reject) => {
            charImg.onload = () => { charImgValid = true; resolve(); };
            charImg.onerror = () => {
                console.warn("Character load failed, skipping."); 
                resolve();
            };
            setTimeout(() => { if(!charImg.complete) resolve(); }, 5000);
        });
    } catch (e) { console.warn(e); }

    if (charImgValid && charImg.naturalWidth > 0) {
        const imgScale = 1.6; 
        const sWidth = size * imgScale;
        const sHeight = size * imgScale * (charImg.height / charImg.width);
        const drawX = (size - sWidth) / 2;
        const drawY = (size * 0.95) - sHeight; 
        ctx.drawImage(charImg, drawX, drawY, sWidth, sHeight);
    }

    // 3. 繪製對話框
    const margin = 50; 
    const bubbleHeight = 220; 
    const bubbleY = size - bubbleHeight - margin;
    const bubbleWidth = size - (margin * 2);
    const cornerRadius = 30;

    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 12;

    drawRoundedRect(ctx, margin, bubbleY, bubbleWidth, bubbleHeight, cornerRadius);
    ctx.fill();
    ctx.stroke();

    // 4. 繪製文字
    ctx.fillStyle = '#000000';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    
    const textX = margin + 40;
    let textY = bubbleY + 35; 
    const textMaxWidth = bubbleWidth - 60; 

    ctx.font = 'bold 42px "Arial", sans-serif'; 
    textY = wrapText(ctx, generatedQuote.setup, textX, textY, textMaxWidth, 50);

    textY += 10; 
    ctx.font = 'italic bold 52px "Arial", sans-serif'; 
    wrapText(ctx, generatedQuote.punchline, textX, textY, textMaxWidth, 60);

    // 5. 繪製 Logo
    let logoImgValid = false;
    const logoImg = new Image();
    logoImg.crossOrigin = "Anonymous";
    const logoSrc = LOGO_URL.includes('?') 
        ? `${LOGO_URL}&t=${timestamp}` 
        : `${LOGO_URL}?t=${timestamp}`;
    logoImg.src = logoSrc;

    try {
        await new Promise((resolve) => {
            logoImg.onload = () => { logoImgValid = true; resolve(); };
            logoImg.onerror = () => { 
                console.warn("Logo load failed, skipping."); 
                resolve(); 
            };
            setTimeout(() => { if(!logoImg.complete) resolve(); }, 3000);
        });
    } catch (e) { console.warn(e); }

    if (logoImgValid && logoImg.naturalWidth > 0) {
        const logoW = 90;
        const logoH = logoW * (logoImg.height / logoImg.width);
        const logoX = size - margin - logoW - 20;
        const logoY = size - margin - logoH - 20;
        ctx.drawImage(logoImg, logoX, logoY, logoW, logoH);
    }

    // 6. 下載檔案
    canvas.toBlob((blob) => {
        if (!blob) {
            setDownloadError("圖片權限錯誤 (CORS)");
            setIsDownloading(false);
            return;
        }
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.download = `meankrew-${Date.now()}.png`;
        link.href = url;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        setIsDownloading(false);
    }, 'image/png');

    } catch (err) {
    console.error("Download Error:", err);
    setDownloadError("下載失敗：圖片被瀏覽器阻擋 (CORS)");
    setIsDownloading(false);
    }
};

return (
    <div className="min-h-screen bg-neutral-100 text-neutral-900 font-sans flex flex-col items-center p-3 md:p-8">
    
    {/* Header */}
    <div className="w-full max-w-4xl flex justify-between items-center mb-4 md:mb-8">
        <div className="font-black text-xl md:text-2xl italic tracking-tighter transform -skew-x-12 border-2 md:border-4 border-black px-2 py-1 bg-red-600 text-white shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] md:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            MEAN KREW
        </div>
        <div className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-neutral-500">
            Meme v1.7
        </div>
    </div>

    <div className="w-full max-w-6xl flex flex-col lg:flex-row gap-6 md:gap-8 items-start justify-center">
        
        {/* LEFT Controls */}
        <div className="w-full lg:w-1/3 space-y-4 md:space-y-6">
            <div className="bg-white border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] md:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
                
                {/* Tab Switcher */}
                <div className="flex border-b-4 border-black">
                    <button 
                        onClick={() => setMode('auto')}
                        className={`flex-1 py-3 font-black uppercase text-xs md:text-sm flex items-center justify-center gap-2 transition-colors ${mode === 'auto' ? 'bg-yellow-300' : 'bg-white hover:bg-gray-50'}`}
                    >
                        <Dices className="w-4 h-4" />
                        Auto Roast
                    </button>
                    <button 
                        onClick={() => setMode('custom')}
                        className={`flex-1 py-3 font-black uppercase text-xs md:text-sm flex items-center justify-center gap-2 transition-colors border-l-4 border-black ${mode === 'custom' ? 'bg-yellow-300' : 'bg-white hover:bg-gray-50'}`}
                    >
                        <Edit3 className="w-4 h-4" />
                        Custom Text
                    </button>
                </div>

                <div className="p-4 md:p-6">
                    <h2 className="text-lg md:text-xl font-black mb-3 md:mb-4 uppercase italic">
                        {mode === 'auto' ? '1. Config Victim' : '1. Write Your Own'}
                    </h2>
                    
                    <div className="space-y-3 md:space-y-4">
                        {mode === 'auto' ? (
                            // AUTO MODE INPUTS
                            <>
                                <div>
                                    <label className="block text-xs font-bold uppercase mb-1">Who (Character)</label>
                                    <input 
                                        type="text" 
                                        value={characterText}
                                        onChange={(e) => setCharacterText(e.target.value)}
                                        className="w-full border-2 border-black p-2 md:p-3 font-bold focus:outline-none focus:bg-yellow-100 transition-colors text-base"
                                        placeholder="e.g. The Founder"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold uppercase mb-1">Topic (The Bag)</label>
                                    <input 
                                        type="text" 
                                        value={topicText}
                                        onChange={(e) => setTopicText(e.target.value)}
                                        className="w-full border-2 border-black p-2 md:p-3 font-bold focus:outline-none focus:bg-yellow-100 transition-colors text-base"
                                        placeholder="e.g. 0.05 ETH floor"
                                    />
                                </div>
                            </>
                        ) : (
                            // CUSTOM MODE INPUTS
                            <>
                                <div>
                                    <label className="block text-xs font-bold uppercase mb-1">Top Line (Setup)</label>
                                    <textarea 
                                        rows={2}
                                        value={customSetup}
                                        onChange={(e) => setCustomSetup(e.target.value)}
                                        className="w-full border-2 border-black p-2 md:p-3 font-bold focus:outline-none focus:bg-yellow-100 transition-colors text-base resize-none"
                                        placeholder="Write the setup here..."
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold uppercase mb-1">Bottom Line (Punchline)</label>
                                    <textarea 
                                        rows={2}
                                        value={customPunchline}
                                        onChange={(e) => setCustomPunchline(e.target.value)}
                                        className="w-full border-2 border-black p-2 md:p-3 font-bold focus:outline-none focus:bg-yellow-100 transition-colors text-base resize-none"
                                        placeholder="Write the punchline here..."
                                    />
                                </div>
                            </>
                        )}

                        <button 
                            onClick={randomizeInputs}
                            className="text-xs font-bold flex items-center text-neutral-500 hover:text-black py-1"
                        >
                            <RefreshCw className="w-3 h-3 mr-1" /> 
                            {mode === 'auto' ? 'Randomize Words' : 'Fill with Example'}
                        </button>
                    </div>
                </div>
            </div>

            <button 
                onClick={generateContent}
                disabled={isAnimating}
                className="w-full bg-red-600 text-white font-black text-xl md:text-2xl py-4 md:py-6 uppercase italic tracking-tighter border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] md:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[2px] active:translate-y-[4px] active:shadow-none transition-all flex justify-center items-center gap-2"
            >
                <Zap className="w-6 h-6 md:w-8 md:h-8 fill-white" />
                {isAnimating ? 'Cooking...' : 'GENERATE'}
            </button>
        </div>

        {/* RIGHT Preview */}
        <div ref={previewRef} className="w-full lg:w-1/2 flex flex-col items-center">
            
            {/* Preview Card */}
            <div className="relative w-full aspect-square border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] md:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] bg-white overflow-hidden flex flex-col">
                
                {activeCharacter ? (
                    <>
                        <div 
                            className="absolute inset-0 z-0 transition-colors duration-300" 
                            style={{ backgroundColor: activeCharacter.color }} 
                        />

                        <div className="absolute inset-0 z-10 flex items-end justify-center pb-[5%] pointer-events-none">
                            <img 
                                src={activeCharacter.src} 
                                alt="Character" 
                                className="w-[160%] max-w-none object-cover translate-y-[10%]" 
                            />
                        </div>

                        <div className="absolute bottom-[3%] left-[4%] right-[4%] z-20 bg-white border-[4px] md:border-[8px] border-black rounded-[15px] md:rounded-[20px] p-3 md:p-5 flex flex-col justify-center min-h-[18%]">
                            {generatedQuote && (
                                <div className="text-black font-sans text-left">
                                    <p className="text-sm sm:text-base md:text-xl font-bold leading-tight mb-1">
                                        {generatedQuote.setup}
                                    </p>
                                    <p className="text-base sm:text-lg md:text-2xl font-black italic leading-tight">
                                        {generatedQuote.punchline}
                                    </p>
                                </div>
                            )}
                            <img 
                                src={LOGO_URL} 
                                className="absolute bottom-2 right-2 md:bottom-3 md:right-3 w-10 md:w-14 opacity-80" 
                                alt="Logo"
                            />
                        </div>
                    </>
                ) : (
                    <div className="flex flex-col items-center justify-center h-full text-neutral-400">
                        <ImageIcon className="w-12 h-12 md:w-16 md:h-16 mb-4 opacity-20" />
                        <p className="font-black uppercase text-lg md:text-xl opacity-20">Ready to Roast</p>
                    </div>
                )}

            </div>

            {/* Download Button */}
            {generatedQuote && (
                <div className="w-full flex flex-col items-center mt-4 md:mt-6 gap-2">
                    <button 
                        onClick={handleDownloadImage}
                        disabled={isDownloading}
                        className={`w-full md:w-auto bg-black text-white font-bold text-base md:text-lg py-3 md:py-4 px-8 md:px-10 rounded-full border-2 border-transparent hover:bg-neutral-800 flex items-center justify-center gap-2 transition-colors ${isDownloading ? 'opacity-75 cursor-not-allowed' : ''}`}
                    >
                        {isDownloading ? (
                            <>
                                <RefreshCw className="w-4 h-4 md:w-5 md:h-5 animate-spin" />
                                Generating...
                            </>
                        ) : (
                            <>
                                <Download className="w-4 h-4 md:w-5 md:h-5" />
                                Download for X / Twitter
                            </>
                        )}
                    </button>
                    
                    {downloadError && (
                        <div className="text-red-600 text-xs font-bold bg-red-100 px-4 py-2 rounded border border-red-200 flex items-center gap-2 animate-bounce">
                            <AlertCircle className="w-4 h-4" />
                            {downloadError}
                        </div>
                    )}
                </div>
            )}

        </div>
    </div>

    {/* Footer Link */}
    <div className="mt-12 mb-6 text-center">
        <a 
        href="https://x.com/Mean_Krew" 
        target="_blank" 
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-neutral-500 hover:text-black font-bold uppercase tracking-widest text-xs md:text-sm transition-colors group"
        >
        <span>Powered by</span>
        {/* Logo 容器：這層負責變色 (黑底 -> 紅底) */}
        <div className="bg-black text-white px-2 py-1 transform -skew-x-12 group-hover:bg-red-600 transition-colors flex items-center justify-center">
            {FOOTER_LOGO_URL ? (
                /* 如果有圖片 Logo，顯示圖片 */
                <img src={FOOTER_LOGO_URL} alt="Mean Krew" className="h-4 md:h-5 w-auto object-contain transform skew-x-12" />
            ) : (
                /* 如果沒有，顯示純文字 */
                <span>MEAN KREW</span>
            )}
        </div>
        </a>
    </div>

    </div>
);
}