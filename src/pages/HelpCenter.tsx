import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Search, ChevronRight, ArrowLeft } from "lucide-react";
import { MarketingShell } from "@/components/primitives/MarketingShell";
import { LandingTestFooter } from "@/components/landing-test/LandingTestFooter";
import yanguLogo from "@/assets/yangu-logo-full.png";
import { Button } from "@/components/ui/button";
import { FAQ_CATEGORIES } from "@/data/faqData";

export default function HelpCenter() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const filteredCategories = useMemo(() => {
    if (!searchQuery.trim()) return FAQ_CATEGORIES;
    const q = searchQuery.toLowerCase();
    return FAQ_CATEGORIES.map((cat) => ({
      ...cat,
      faqs: cat.faqs.filter(
        (f) => f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q)
      ),
    })).filter((cat) => cat.faqs.length > 0);
  }, [searchQuery]);

  const activeCat = filteredCategories.find((c) => c.key === activeCategory);

  return (
    <MarketingShell
      header={
        <header className="w-full px-6 py-4">
          <div className="max-w-[1200px] mx-auto flex items-center justify-between">
            <img
              src={yanguLogo}
              alt="yangu"
              className="h-7 w-auto cursor-pointer opacity-80 hover:opacity-100 transition-opacity"
              onClick={() => navigate("/")}
            />
            <Button variant="outline" size="sm" onClick={() => navigate("/support")}>
              ← Support
            </Button>
          </div>
        </header>
      }
      footer={
        <div className="max-w-[1200px] mx-auto px-6">
          <LandingTestFooter />
        </div>
      }
    >
      {/* Hero */}
      <section className="pt-16 pb-8 text-center px-4">
        <h1 className="text-4xl sm:text-5xl font-bold text-foreground tracking-tight mb-4">
          Help Center
        </h1>
        <p className="text-muted-foreground text-base max-w-md mx-auto mb-8">
          Find answers to common questions about YANGU.
        </p>
        <div className="max-w-lg mx-auto relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setActiveCategory(null);
            }}
            placeholder="Search FAQs..."
            className="w-full pl-11 pr-4 py-3.5 rounded-full text-sm bg-muted/60 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
      </section>

      <section className="max-w-[900px] mx-auto px-4 pb-20">
        {/* Back button when viewing a category */}
        {activeCategory && (
          <button
            onClick={() => setActiveCategory(null)}
            className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" /> All Categories
          </button>
        )}

        {!activeCategory ? (
          /* Category grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {filteredCategories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className="text-left p-5 rounded-xl border border-border/50 transition-colors hover:border-border hover:bg-muted/30"
              >
                <p className="text-sm font-semibold text-foreground mb-1">{cat.label}</p>
                <p className="text-xs text-muted-foreground">{cat.faqs.length} articles</p>
              </button>
            ))}
          </div>
        ) : activeCat ? (
          /* FAQ list */
          <div>
            <h2 className="text-xl font-semibold text-foreground mb-6">{activeCat.label}</h2>
            <div className="space-y-4">
              {activeCat.faqs.map((faq, i) => (
                <details
                  key={i}
                  className="group rounded-xl border border-border/50 overflow-hidden"
                >
                  <summary className="flex items-center justify-between cursor-pointer p-4 text-sm font-medium text-foreground hover:bg-muted/30 transition-colors">
                    {faq.q}
                    <ChevronRight className="w-4 h-4 text-muted-foreground transition-transform group-open:rotate-90 shrink-0 ml-3" />
                  </summary>
                  <div className="px-4 pb-4 text-sm text-muted-foreground leading-relaxed">
                    {faq.a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        ) : null}

        {filteredCategories.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-sm">No results found for "{searchQuery}"</p>
            <p className="text-muted-foreground text-xs mt-1">
              Try different keywords or <button onClick={() => navigate("/support")} className="underline">contact support</button>.
            </p>
          </div>
        )}
      </section>
    </MarketingShell>
  );
}
