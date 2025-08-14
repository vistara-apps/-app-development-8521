import React, { useState } from 'react';
import { ShoppingBag, Star, CreditCard, Wallet, Check } from 'lucide-react';
import { cosmeticItems } from '../data/cosmetics';
import { usePaymentContext } from '../hooks/usePaymentContext';
import Button from '../components/Button';
import Card from '../components/Card';

const ShopView = () => {
  const [ownedItems, setOwnedItems] = useState([1]); // User owns first item by default
  const [purchasingItem, setPurchasingItem] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('crypto'); // 'crypto' or 'card'
  const { createSession } = usePaymentContext();

  const handlePurchase = async (item) => {
    setPurchasingItem(item.itemId);
    
    try {
      if (paymentMethod === 'crypto') {
        // Use crypto payment
        await createSession(`$${item.priceUSD}`);
        setOwnedItems(prev => [...prev, item.itemId]);
        alert(`Successfully purchased ${item.name}!`);
      } else {
        // Simulate credit card payment
        await new Promise(resolve => setTimeout(resolve, 2000));
        setOwnedItems(prev => [...prev, item.itemId]);
        alert(`Successfully purchased ${item.name} with credit card!`);
      }
    } catch (error) {
      console.error('Purchase failed:', error);
      alert(`Purchase failed: ${error.message}`);
    } finally {
      setPurchasingItem(null);
    }
  };

  const getPreviewStyle = (preview) => {
    const styles = {
      neon: 'bg-gradient-to-br from-cyan-400 via-purple-500 to-pink-500',
      galaxy: 'bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900',
      fire: 'bg-gradient-to-br from-red-500 via-orange-500 to-yellow-500',
      crystal: 'bg-gradient-to-br from-blue-200 via-cyan-300 to-teal-200',
      retro: 'bg-gradient-to-br from-purple-600 via-pink-600 to-red-500'
    };
    return styles[preview] || 'bg-gradient-to-br from-gray-400 to-gray-600';
  };

  const getCategoryIcon = (type) => {
    switch (type) {
      case 'tile_skin': return '🎯';
      case 'background': return '🌌';
      case 'effect': return '✨';
      case 'theme_pack': return '🎨';
      default: return '🎮';
    }
  };

  return (
    <div className="p-4 max-w-screen-md mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-text mb-2 flex items-center gap-2">
          <ShoppingBag className="w-7 h-7 text-accent" />
          Cosmetic Shop
        </h2>
        <p className="text-text-muted">Customize your rhythm experience</p>
      </div>

      {/* Payment Method Selector */}
      <Card className="mb-6">
        <h3 className="font-bold text-text mb-3 flex items-center gap-2">
          <CreditCard className="w-5 h-5" />
          Payment Method
        </h3>
        <div className="flex gap-3">
          <button
            onClick={() => setPaymentMethod('crypto')}
            className={`flex-1 p-3 rounded-lg border transition-colors ${
              paymentMethod === 'crypto'
                ? 'bg-primary/20 border-primary text-primary'
                : 'bg-surface/50 border-primary/30 text-text-muted hover:bg-surface'
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <Wallet className="w-4 h-4" />
              <span className="font-medium">Crypto (USDC)</span>
            </div>
          </button>
          <button
            onClick={() => setPaymentMethod('card')}
            className={`flex-1 p-3 rounded-lg border transition-colors ${
              paymentMethod === 'card'
                ? 'bg-primary/20 border-primary text-primary'
                : 'bg-surface/50 border-primary/30 text-text-muted hover:bg-surface'
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <CreditCard className="w-4 h-4" />
              <span className="font-medium">Credit Card</span>
            </div>
          </button>
        </div>
      </Card>

      {/* Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {cosmeticItems.map(item => {
          const isOwned = ownedItems.includes(item.itemId);
          const isPurchasing = purchasingItem === item.itemId;
          
          return (
            <Card key={item.itemId} className={`relative ${isOwned ? 'bg-green-900/20 border-green-500/30' : ''}`}>
              {isOwned && (
                <div className="absolute top-3 right-3 bg-green-500 text-white rounded-full p-1">
                  <Check className="w-4 h-4" />
                </div>
              )}
              
              {/* Preview */}
              <div className={`w-full h-24 rounded-lg mb-4 ${getPreviewStyle(item.preview)} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                  <span className="text-2xl">{getCategoryIcon(item.type)}</span>
                </div>
              </div>
              
              {/* Item Info */}
              <div className="mb-4">
                <h3 className="font-bold text-text mb-1">{item.name}</h3>
                <p className="text-text-muted text-sm mb-2">{item.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-text-muted text-sm capitalize">
                    {item.type.replace('_', ' ')}
                  </span>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-accent fill-current" />
                    <span className="text-accent font-bold">${item.priceUSD}</span>
                  </div>
                </div>
              </div>
              
              {/* Purchase Button */}
              {isOwned ? (
                <Button variant="secondary" disabled className="w-full">
                  <Check className="w-4 h-4" />
                  Owned
                </Button>
              ) : (
                <Button
                  variant="accent"
                  onClick={() => handlePurchase(item)}
                  disabled={isPurchasing}
                  className="w-full"
                >
                  {isPurchasing ? (
                    <>
                      <div className="w-4 h-4 border-2 border-bg border-t-transparent rounded-full animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      {paymentMethod === 'crypto' ? <Wallet className="w-4 h-4" /> : <CreditCard className="w-4 h-4" />}
                      Buy ${item.priceUSD}
                    </>
                  )}
                </Button>
              )}
            </Card>
          );
        })}
      </div>

      {/* Info Card */}
      <Card className="mt-6 bg-primary/5 border-primary/20">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
            <Star className="w-4 h-4 text-primary" />
          </div>
          <div>
            <h3 className="font-bold text-text mb-1">Cosmetic Items Only</h3>
            <p className="text-text-muted text-sm">
              All items are purely cosmetic and don't affect gameplay. 
              Personalize your experience without gaining competitive advantages.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ShopView;