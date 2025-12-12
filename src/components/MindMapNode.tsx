import { useState } from "react";
import { ChevronDown, ChevronRight, Brain, Activity, Stethoscope } from "lucide-react";
import { MindMapNode as MindMapNodeType } from "@/types/mindmap";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import avcIllustration from "@/assets/avc-illustration.jpg";
import tceIllustration from "@/assets/tce-illustration.jpg";
import parkinsonIllustration from "@/assets/parkinson-illustration.jpg";
import ataxiaIllustration from "@/assets/ataxia-illustration.jpg";
import escleroseMultiplaIllustration from "@/assets/esclerose-multipla-illustration.jpg";
import arteriasCerebrais from "@/assets/arterias-cerebrais.jpg";
import carotidaInterna from "@/assets/carotida-interna.jpg";
import cerebralMedia from "@/assets/cerebral-media.jpg";
import circulacaoPosterior from "@/assets/circulacao-posterior.jpg";
import neuronioEstrutura from "@/assets/neuronio-estrutura.jpeg";
import celulasGlia from "@/assets/celulas-glia.jpg";
import sncVisaoGeral from "@/assets/snc-visao-geral.jpg";
import lobosCerebrais from "@/assets/lobos-cerebrais.jpg";
import loboFrontal from "@/assets/lobo-frontal.jpg";
import loboParietal from "@/assets/lobo-parietal.jpg";
import loboTemporal from "@/assets/lobo-temporal.jpg";
import loboOccipital from "@/assets/lobo-occipital.jpg";
import loboInsular from "@/assets/lobo-insular.jpg";
import corpoCelular from "@/assets/corpo-celular.jpg";
import dendritos from "@/assets/dendritos.jpg";
import axonio from "@/assets/axonio.jpg";
import astrocitos from "@/assets/astrocitos.jpg";
import oligodendrocitos from "@/assets/oligodendrocitos.jpg";
import microglias from "@/assets/microglias.jpg";
import ependimarias from "@/assets/ependimarias.jpg";
import cerebelo from "@/assets/cerebelo.jpg";
import troncoEncefalico from "@/assets/tronco-encefalico.jpg";
import cerebralAnterior from "@/assets/cerebral-anterior.jpg";
import sistemaVertrobasilar from "@/assets/sistema-vertebrobasilar.jpg";
import arteriaBasilar from "@/assets/arteria-basilar.jpg";
import cerebralPosterior from "@/assets/cerebral-posterior.jpg";
import sinapse from "@/assets/sinapse.jpg"
import arteriasCerebraisCompleto from "@/assets/arterias-cerebrais-completo.jpg"

interface MindMapNodeProps {
  node: MindMapNodeType;
  level?: number;
  isRoot?: boolean;
}

const colorClasses = {
  "neural-blue": "border-l-4 border-l-primary hover:shadow-glow",
  "neural-purple": "border-l-4 border-l-secondary hover:shadow-[0_0_30px_hsl(262_83%_58%/0.3)]",
  "neural-teal": "border-l-4 border-l-accent hover:shadow-[0_0_30px_hsl(174_64%_47%/0.3)]",
};

const iconMap = {
  0: Brain,
  1: Activity,
  2: Stethoscope,
};

const imageMap: Record<string, string> = {
  "avc-illustration.jpg": avcIllustration,
  "tce-illustration.jpg": tceIllustration,
  "parkinson-illustration.jpg": parkinsonIllustration,
  "ataxia-illustration.jpg": ataxiaIllustration,
  "esclerose-multipla-illustration.jpg": escleroseMultiplaIllustration,
  "arterias-cerebrais.jpg": arteriasCerebrais,
  "arterias-cerebrais-completo.jpg": arteriasCerebraisCompleto,
  "carotida-interna.jpg": carotidaInterna,
  "cerebral-media.jpg": cerebralMedia,
  "circulacao-posterior.jpg": circulacaoPosterior,
  "neuronio-estrutura.jpg": neuronioEstrutura,
  "celulas-glia.jpg": celulasGlia,
  "snc-visao-geral.jpg": sncVisaoGeral,
  "lobos-cerebrais.jpg": lobosCerebrais,
  "lobo-frontal.jpg": loboFrontal,
  "lobo-parietal.jpg": loboParietal,
  "lobo-temporal.jpg": loboTemporal,
  "lobo-occipital.jpg": loboOccipital,
  "lobo-insular.jpg": loboInsular,
  "corpo-celular.jpg": corpoCelular,
  "dendritos.jpg": dendritos,
  "axonio.jpg": axonio, 
  "astrocitos.jpg": astrocitos,
  "oligodendrocitos.jpg": oligodendrocitos,
  "microglias.jpg": microglias,
  "ependimarias.jpg": ependimarias,
  "cerebelo.jpg": cerebelo,
  "tronco-encefalico.jpg": troncoEncefalico,
  "cerebral-anterior.jpg": cerebralAnterior,
  "sistema-vertebrobasilar.jpg": sistemaVertrobasilar,
  "arteria-basilar.jpg": arteriaBasilar,
  "cerebral-posterior.jpg": cerebralPosterior,
  "sinapse.jpg": sinapse
};

export const MindMapNode = ({ node, level = 0, isRoot = false }: MindMapNodeProps) => {
  const [isExpanded, setIsExpanded] = useState(isRoot);
  const hasChildren = node.children && node.children.length > 0;

  const Icon = iconMap[Math.min(level, 2) as keyof typeof iconMap];
  const colorClass = node.color ? colorClasses[node.color] : colorClasses["neural-blue"];

  const handleToggle = () => {
    if (hasChildren) {
      setIsExpanded(!isExpanded);
    }
  };

  return (
    <div className="w-full animate-fade-in">
      <Card
        className={cn(
          "gradient-card shadow-card transition-smooth cursor-pointer hover:scale-[1.02]",
          colorClass,
          isRoot && "animate-pulse-glow"
        )}
        onClick={handleToggle}
      >
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3 flex-1">
              <div className={cn(
                "p-2 rounded-lg",
                node.color === "neural-purple" ? "bg-secondary/20" :
                node.color === "neural-teal" ? "bg-accent/20" :
                "bg-primary/20"
              )}>
                <Icon className={cn(
                  "h-5 w-5",
                  node.color === "neural-purple" ? "text-secondary" :
                  node.color === "neural-teal" ? "text-accent" :
                  "text-primary"
                )} />
              </div>
              <CardTitle className={cn(
                "text-foreground",
                isRoot && "text-2xl",
                level === 1 && "text-xl",
                level >= 2 && "text-lg"
              )}>
                {node.title}
              </CardTitle>
            </div>
            {hasChildren && (
              <Button
                variant="ghost"
                size="sm"
                className="shrink-0"
                onClick={(e) => {
                  e.stopPropagation();
                  handleToggle();
                }}
              >
                {isExpanded ? (
                  <ChevronDown className="h-5 w-5 text-muted-foreground" />
                ) : (
                  <ChevronRight className="h-5 w-5 text-muted-foreground" />
                )}
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent>
          {node.icon && imageMap[node.icon] && (
            <div className="mb-4 rounded-lg overflow-hidden shadow-lg">
              <img 
                src={imageMap[node.icon]} 
                alt={node.title}
                className="w-full h-auto object-cover"
              />
            </div>
          )}
          <CardDescription className="text-muted-foreground leading-relaxed">
            {node.description}
          </CardDescription>
        </CardContent>
      </Card>

      {hasChildren && isExpanded && (
        <div className={cn(
          "mt-4 space-y-4 animate-accordion-down",
          level === 0 && "ml-8",
          level >= 1 && "ml-12"
        )}>
          {node.children!.map((child) => (
            <MindMapNode key={child.id} node={child} level={level + 1} />
          ))}
        </div>
      )}
    </div>
  );
};
