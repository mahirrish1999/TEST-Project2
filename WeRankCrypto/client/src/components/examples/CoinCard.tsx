import CoinCard from '../CoinCard';

export default function CoinCardExample() {
  return (
    <div className="grid gap-4 max-w-2xl">
      <CoinCard
        id="btc"
        name="Bitcoin"
        symbol="BTC"
        image=""
        rating={4.5}
        totalRatings={25840}
        price={65432}
        priceChange24h={2.34}
        marketCap={1280000000000}
        topComment="The king of crypto. Solid store of value with proven track record."
      />
      <CoinCard
        id="eth"
        name="Ethereum"
        symbol="ETH"
        image=""
        rating={4.7}
        totalRatings={18920}
        price={3210}
        priceChange24h={-1.25}
        marketCap={385000000000}
        topComment="Revolutionary smart contract platform. The future of DeFi."
      />
    </div>
  );
}
