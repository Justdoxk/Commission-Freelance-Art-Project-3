const canvas = document.getElementById("paint");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

ctx.fillStyle = "#0f0303";
ctx.fillRect(0, 0, canvas.width, canvas.height);

let scratching = false;
let lastX = 0;
let lastY = 0;
const threshold = 30; 
let canvasDisabled = false;

canvas.addEventListener("mousedown", (e) => {
  if (canvasDisabled) return;
  scratching = true;
  lastX = e.clientX;
  lastY = e.clientY;
});

canvas.addEventListener("mouseup", () => {
  scratching = false;
  checkScratchedPercentage();
});
canvas.addEventListener("mouseleave", () => scratching = false);

canvas.addEventListener("mousemove", (e) => {
  if (!scratching || canvasDisabled) return;

  const dx = e.clientX - lastX;
  const dy = e.clientY - lastY;
  const speed = Math.sqrt(dx * dx + dy * dy);
  const density = Math.min(speed / 120, 0.25);

  scratchPixels(e.clientX, e.clientY, density);

  lastX = e.clientX;
  lastY = e.clientY;
});

function scratchPixels(x, y, density) {
  const radius = 55;
  const size = radius * 2;

  const imgData = ctx.getImageData(
    x - radius,
    y - radius,
    size,
    size
  );

  for (let py = 0; py < size; py++) {
    for (let px = 0; px < size; px++) {
      const dx = px - radius;
      const dy = py - radius;

      if (dx * dx + dy * dy <= radius * radius) {
        const index = (py * size + px) * 4 + 3;

        if (Math.random() < density * 0.6) {
          imgData.data[index] = 0;
        }
      }
    }
  }

  ctx.putImageData(imgData, x - radius, y - radius);
}
function checkScratchedPercentage() {
  const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const pixels = imgData.data;
  let cleared = 0;

  for (let i = 3; i < pixels.length; i += 4) { // canal alpha
    if (pixels[i] === 0) cleared++;
  }

  const percent = (cleared / (canvas.width * canvas.height)) * 100;
  console.log('Surface grattée:', percent.toFixed(2), '%');

  if (percent >= threshold) {
    canvasDisabled = true;
    canvas.style.pointerEvents = 'none'; // NFT cliquables
    console.log('Canvas désactivé, NFT cliquables !');
  }
}

const TEZOS_ADDRESS = 'tz1bGma7xV6mMXN9PNkfaKTKBr9NusbwQTaj';
const API_URL = 'https://api.tzkt.io/v1/tokens/balances';

function ipfsToHttp(uri) {
    return uri ? uri.replace('ipfs://', 'https://ipfs.io/ipfs/') : '';
}

function createOwnerElement(address) {
    const div = document.createElement('div');
    div.className = 'owner-address';
    div.textContent = `Owner: ${address}`;
    return div;
}

function createNftElement(nft) {
    const { name, thumbnailUri } = nft.token.metadata;
    const { address } = nft.token.contract;
    const { tokenId } = nft.token;

    const container = document.createElement('div');
    container.className = 'nft';

    const img = document.createElement('img');
    img.src = ipfsToHttp(thumbnailUri);
    img.alt = name ?? 'NFT image';
    img.loading = 'lazy';

    const title = document.createElement('h2');
    title.textContent = name ?? 'Unnamed NFT';

    container.appendChild(img);
    container.appendChild(title);

    container.addEventListener('click', () => {
        window.open(`https://tzkt.io/${address}/tokens/${tokenId}`, '_blank');
    });

    return container;
}

async function fetchNFTs() {
    const nftContainer = document.getElementById('nft-container');
    if (!nftContainer) return;

    nftContainer.innerHTML = '';
    nftContainer.appendChild(createOwnerElement(TEZOS_ADDRESS));

    try {
        const response = await fetch(`${API_URL}?account=${TEZOS_ADDRESS}&token.standard=fa2&limit=1000`);
        if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
        const data = await response.json();

        const nfts = data.filter(item => item.token?.metadata && item.balance > 0);

        if (!nfts.length) {
            nftContainer.insertAdjacentHTML('beforeend', '<p>No NFTs found.</p>');
            return;
        }

        nfts.forEach(nft => nftContainer.appendChild(createNftElement(nft)));

    } catch (error) {
        console.error('Erreur lors de la récupération des NFTs:', error);
        nftContainer.insertAdjacentHTML('beforeend', '<p>Erreur lors de la récupération des NFTs.</p>');
    }
}
window.addEventListener('load', fetchNFTs);
document.fonts.check("1em Giahfita")
