// components/cards/PricingCard.tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, X, Star, Zap, Crown, Sparkles } from "lucide-react";

interface PricingFeature {
  text: string;
  included: boolean;
}

interface PricingCardProps {
  title: string;
  description: string;
  price: string;
  originalPrice?: string;
  duration?: string;
  features: PricingFeature[];
  popular?: boolean;
  icon: React.ComponentType<{ className?: string }>;
  buttonText?: string;
  onSelect?: () => void;
}

const PricingCard = ({
  title,
  description,
  price,
  originalPrice,
  duration = "one-time",
  features,
  popular = false,
  icon: Icon,
  buttonText = "Get Started",
  onSelect,
}: PricingCardProps) => {
  return (
    <div
      className={`relative overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/20 rounded-2xl p-2 ${popular
        ? "border-2 border-purple-500 scale-105 bg-gradient-to-br from-purple-900/20 to-purple-500/10 shadow-lg shadow-purple-500/30"
        : "border border-gray-700 bg-gray-900/50"
        }`}
    >

      {popular && (
        <div className="absolute top-4 right-4">
          <Badge className="bg-gradient-to-r from-purple-900 to-purple-500 text-white px-3 py-1">
            <Crown className="w-3 h-3 mr-1" />
            Most Popular
          </Badge>
        </div>
      )}

      <div className="bg-gradient-to-br from-gray-800 to-gray-900 text-white rounded-lg p-3 mb-3 border border-gray-700">
        <CardHeader className="text-center pb-4">
          <div className="flex justify-center mb-1">
            <div
              className={`p-3 rounded-full ${popular ? "bg-purple-600 text-white" : "bg-gray-700 text-gray-200"
                }`}
            >
              <Icon className="w-6 h-6" />
            </div>
          </div>
          <CardTitle className="text-xl font-bold text-white">{title}</CardTitle>
          <p className="text-gray-300 text-sm mt-2">{description}</p>
        </CardHeader>

        <div className="text-center">
          <div className="flex items-baseline justify-center gap-2">
            <span className="text-3xl font-bold text-purple-400">${price}</span>
            {originalPrice && (
              <span className="text-lg text-red-400 line-through">
                ${originalPrice}
              </span>
            )}
          </div>
          <p className="text-sm text-gray-300 mt-1">{duration}</p>
        </div>
      </div>

      <CardContent className="space-y-6">
        {/* Features */}
        <div className="space-y-3">
          {features.map((feature, index) => (
            <div key={index} className="flex items-start gap-3 text-sm">
              {feature.included ? (
                <Check
                  className={`w-4 h-4 mt-0.5 flex-shrink-0 ${popular ? "text-green-400" : "text-green-500"
                    }`}
                />
              ) : (
                <X className="w-4 h-4 mt-0.5 flex-shrink-0 text-gray-600" />
              )}
              <span
                className={
                  feature.included
                    ? "text-gray-200"
                    : "text-gray-500 line-through"
                }
              >
                {feature.text}
              </span>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <Button
          className={`w-full ${popular
            ? "bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-400"
            : "bg-gradient-to-r from-gray-700 to-gray-600 hover:from-gray-600 hover:to-gray-500"
            } text-white font-semibold shadow-lg hover:shadow-xl transition-all`}
          size="lg"
          onClick={onSelect}
        >
          {popular && <Zap className="w-4 h-4 mr-2" />}
          {buttonText}
        </Button>

        {/* Guarantee Badge */}
        <div className="text-center">
          <Badge variant="outline" className="text-xs border-gray-600 text-gray-300 hover:bg-gray-800">
            <Sparkles className="w-3 h-3 mr-1" />
            100% Satisfaction Guarantee
          </Badge>
        </div>
      </CardContent>
    </div>
  );
};

export default PricingCard;
