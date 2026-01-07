const cryptoWrapper = document.getElementById("crypto-wrapper");

const buildScreen = async () => {
  const response = await fetch("https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=52&page=1");
  const coins = await response.json();

  coins.sort((a, b) => {
    return a.name.toLowerCase().localeCompare(b.name.toLowerCase());
  });

  coins.forEach((coin) => {
    const card = document.createElement("div");
    card.classList.add("card");

    const title = document.createElement("h2");
    title.innerText = coin.name;

    const symbol = document.createElement("h2");
    symbol.innerText = "( " + coin.symbol.toUpperCase() + " )";

    const price = document.createElement("h2");
    price.textContent = "Price: " + coin.current_price + "$";

    const image = document.createElement("img");
    image.classList.add("image-wrapper");
    image.src = coin.image;

    if (coin.current_price >= 100) {
      card.style.borderColor = "gold";
      card.style.boxShadow = "1px 1px 7px gold";
    } else {
      card.style.borderColor = "silver";
      card.style.boxShadow = "1px 1px 7px silver";
    }
    card.append(title, symbol, price, image);
    cryptoWrapper.appendChild(card);

    card.addEventListener("click", () => {
      console.log(coin.name);
    });
  });
};

buildScreen();
