import { MindMapNode } from "@/components/MindMapNode";
import References from "@/components/References";
import { sncData } from "@/types/mindmap";
import { Brain } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl gradient-neural">
              <Brain className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">
                Mapa Mental de Neuroanatomia
              </h1>
              <p className="text-muted-foreground mt-1">
                Explore o Sistema Nervoso e suas lesões de forma interativa
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <Tabs defaultValue="mindmap" className="space-y-8">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2">
            <TabsTrigger value="mindmap">Mapa Mental</TabsTrigger>
            <TabsTrigger value="references">Referências</TabsTrigger>
          </TabsList>

          <TabsContent value="mindmap" className="space-y-8">
            <div className="p-6 gradient-card rounded-2xl shadow-card border border-border">
              <h2 className="text-xl font-semibold text-foreground mb-2">
                Como usar este mapa mental
              </h2>
              <p className="text-muted-foreground">
                Clique em cada estrutura para expandir e explorar suas sub-regiões. 
                O mapa está organizado hierarquicamente, começando pelo Sistema Nervoso,
                passando pelo Sistema Nervoso Central e incluindo as principais lesões neurológicas.
              </p>
            </div>

            <MindMapNode node={sncData} isRoot={true} />
          </TabsContent>

          <TabsContent value="references">
            <References />
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="mt-16 border-t border-border bg-card/30 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-6 text-center">
          <p className="text-muted-foreground text-sm">
            Mapa Mental de Reabilitação Neurológica • Sistema Nervoso e Lesões
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
