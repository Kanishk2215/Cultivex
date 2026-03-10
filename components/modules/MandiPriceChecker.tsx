'use client';

import { useState, useMemo } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { TrendingUp, TrendingDown, Search } from 'lucide-react';
import {
  searchPrices,
  getAllCommodities,
  calculateTrendAnalysis,
  MandiPrice,
} from '@/lib/services/priceService';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

export default function MandiPriceChecker() {
  const [searchQuery, setSearchQuery] = useState('Rice');
  const [sortBy, setSortBy] = useState<'price' | 'market'>('market');

  const commodities = useMemo(() => getAllCommodities(), []);
  const results = useMemo(() => searchPrices(searchQuery), [searchQuery]);
  const trendAnalysis = useMemo(
    () => calculateTrendAnalysis(searchQuery),
    [searchQuery]
  );

  const sortedResults = useMemo(() => {
    const sorted = [...results];
    if (sortBy === 'price') {
      sorted.sort((a, b) => b.modalPrice - a.modalPrice);
    }
    return sorted;
  }, [results, sortBy]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-foreground mb-2">Mandi Price Checker</h2>
        <p className="text-muted-foreground">
          Check current market prices for commodities across different regions
        </p>
      </div>

      {/* Search Section */}
      <Card className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <Label className="text-sm font-medium mb-2 block">Search Commodity</Label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search or browse..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <div>
            <Label className="text-sm font-medium mb-2 block">Sort By</Label>
            <div className="flex gap-2">
              <Button
                onClick={() => setSortBy('market')}
                variant={sortBy === 'market' ? 'default' : 'outline'}
                className="flex-1 text-sm"
              >
                Market
              </Button>
              <Button
                onClick={() => setSortBy('price')}
                variant={sortBy === 'price' ? 'default' : 'outline'}
                className="flex-1 text-sm"
              >
                Price
              </Button>
            </div>
          </div>

          <div>
            <Label className="text-sm font-medium mb-2 block">Quick Select</Label>
            <select
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground text-sm"
            >
              {commodities.map((commodity) => (
                <option key={commodity} value={commodity}>
                  {commodity}
                </option>
              ))}
            </select>
          </div>
        </div>
      </Card>

      {/* Trend Analysis */}
      {searchQuery && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="p-6 bg-gradient-to-br from-primary/5 to-accent/5 border-primary/50">
            <p className="text-xs text-muted-foreground font-semibold mb-2">AVERAGE PRICE</p>
            <p className="text-2xl font-bold text-foreground">₹{trendAnalysis.avgPrice}</p>
            <p className="text-xs text-muted-foreground mt-2">per quintal</p>
          </Card>

          <Card className="p-6">
            <p className="text-xs text-muted-foreground font-semibold mb-2">MINIMUM PRICE</p>
            <p className="text-2xl font-bold text-foreground">₹{trendAnalysis.minPrice}</p>
            <p className="text-xs text-muted-foreground mt-2">lowest recorded</p>
          </Card>

          <Card className="p-6">
            <p className="text-xs text-muted-foreground font-semibold mb-2">MAXIMUM PRICE</p>
            <p className="text-2xl font-bold text-foreground">₹{trendAnalysis.maxPrice}</p>
            <p className="text-xs text-muted-foreground mt-2">highest recorded</p>
          </Card>

          <Card className="p-6">
            <p className="text-xs text-muted-foreground font-semibold mb-2">TREND</p>
            <div className="flex items-center gap-2 mt-1">
              {trendAnalysis.trend === 'Upward' ? (
                <>
                  <TrendingUp className="w-5 h-5 text-green-500" />
                  <p className="text-lg font-bold text-green-600">{trendAnalysis.trend}</p>
                </>
              ) : (
                <>
                  <TrendingDown className="w-5 h-5 text-red-500" />
                  <p className="text-lg font-bold text-red-600">{trendAnalysis.trend}</p>
                </>
              )}
            </div>
          </Card>
        </div>
      )}

      {/* Price Table */}
      <Card className="overflow-hidden">
        <Table>
          <TableHeader className="bg-background/50">
            <TableRow className="border-b border-border hover:bg-transparent">
              <TableHead className="text-sm font-semibold text-foreground">Commodity</TableHead>
              <TableHead className="text-sm font-semibold text-foreground">Market</TableHead>
              <TableHead className="text-right text-sm font-semibold text-foreground">
                Min Price (₹)
              </TableHead>
              <TableHead className="text-right text-sm font-semibold text-foreground">
                Max Price (₹)
              </TableHead>
              <TableHead className="text-right text-sm font-semibold text-foreground">
                Modal Price (₹)
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedResults.length > 0 ? (
              sortedResults.map((price, idx) => (
                <TableRow
                  key={idx}
                  className="border-b border-border hover:bg-background/50 transition-colors"
                >
                  <TableCell className="font-medium text-foreground">{price.commodity}</TableCell>
                  <TableCell className="text-foreground">{price.market}</TableCell>
                  <TableCell className="text-right text-foreground">{price.minPrice}</TableCell>
                  <TableCell className="text-right text-foreground">{price.maxPrice}</TableCell>
                  <TableCell className="text-right font-semibold text-primary">
                    {price.modalPrice}
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-8">
                  <p className="text-muted-foreground">No prices found for "{searchQuery}"</p>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Card>

      {/* Market Tips */}
      <Card className="p-6 border-accent/50 bg-gradient-to-r from-accent/5 to-secondary/5">
        <h4 className="font-semibold text-foreground mb-4">Market Tips</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-sm font-medium text-foreground mb-2">Best Time to Sell</p>
            <p className="text-sm text-muted-foreground">
              Prices tend to peak during festive seasons and post-harvest periods. Monitor trends to sell at maximum price.
            </p>
          </div>
          <div>
            <p className="text-sm font-medium text-foreground mb-2">Regional Variation</p>
            <p className="text-sm text-muted-foreground">
              Prices vary significantly across regions. Metropolitan markets often offer premium prices compared to rural areas.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
