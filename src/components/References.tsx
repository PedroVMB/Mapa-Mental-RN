import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen } from "lucide-react";

const references = [
  {
    citation: "BEAR, M. F.; CONNORS, B. W.; PARADISO, M. A. Neurociências: desvendando o sistema nervoso. 4. ed. Porto Alegre: Artmed, 2017.",
    category: "Neuroanatomia Geral"
  },
  {
    citation: "MACHADO, A. B. M.; HAERTEL, L. M. Neuroanatomia funcional. 3. ed. São Paulo: Atheneu, 2014.",
    category: "Neuroanatomia Geral"
  },
  {
    citation: "NETTER, F. H. Atlas de anatomia humana. 7. ed. Rio de Janeiro: Elsevier, 2019.",
    category: "Neuroanatomia Geral"
  },
  {
    citation: "SOBOTTA, J. Atlas de anatomia humana. 24. ed. Rio de Janeiro: Guanabara Koogan, 2018.",
    category: "Neuroanatomia Geral"
  },
  {
    citation: "MOORE, K. L.; DALLEY, A. F.; AGUR, A. M. R. Anatomia orientada para a clínica. 8. ed. Rio de Janeiro: Guanabara Koogan, 2018.",
    category: "Neuroanatomia Geral"
  },
  {
    citation: "KANDEL, E. R. et al. Princípios de neurociências. 5. ed. Porto Alegre: AMGH, 2014.",
    category: "Células Neurais"
  },
  {
    citation: "PURVES, D. et al. Neurociências. 5. ed. Porto Alegre: Artmed, 2016.",
    category: "Células Neurais"
  },
  {
    citation: "LENT, R. Cem bilhões de neurônios: conceitos fundamentais de neurociência. 2. ed. São Paulo: Atheneu, 2010.",
    category: "Células Neurais"
  },
  {
    citation: "NOLTE, J. O cérebro humano: introdução à anatomia funcional. 7. ed. Rio de Janeiro: Elsevier, 2017.",
    category: "Neuroanatomia Funcional"
  },
  {
    citation: "CROSSMAN, A. R.; NEARY, D. Neuroanatomia: texto e atlas em cores. 6. ed. Rio de Janeiro: Elsevier, 2021.",
    category: "Neuroanatomia Funcional"
  },
  {
    citation: "MARTIN, J. H. Neuroanatomia: texto e atlas. 4. ed. Porto Alegre: AMGH, 2013.",
    category: "Neuroanatomia Funcional"
  },
  {
    citation: "DAMÁSIO, A. R. O erro de Descartes: emoção, razão e o cérebro humano. São Paulo: Companhia das Letras, 2012.",
    category: "Neuroanatomia Funcional"
  },
  {
    citation: "TRATADO de neurologia da Academia Brasileira de Neurologia. 2. ed. Rio de Janeiro: Elsevier, 2019.",
    category: "Vascularização Cerebral"
  },
  {
    citation: "MENESES, M. S.; TEIVE, H. A. G. Doença de Parkinson. 2. ed. Rio de Janeiro: Guanabara Koogan, 2013.",
    category: "Patologias Neurológicas"
  },
  {
    citation: "MINISTÉRIO DA SAÚDE. Manual de rotinas para atenção ao AVC. Brasília: Ministério da Saúde, 2013.",
    category: "AVC"
  },
  {
    citation: "LUNDY-EKMAN, L. Neurociência: fundamentos para reabilitação. 4. ed. Rio de Janeiro: Elsevier, 2018.",
    category: "Reabilitação"
  }
];

const References = () => {
  const groupedReferences = references.reduce((acc, ref) => {
    if (!acc[ref.category]) {
      acc[ref.category] = [];
    }
    acc[ref.category].push(ref.citation);
    return acc;
  }, {} as Record<string, string[]>);

  return (
    <div className="space-y-6">
      <div className="p-6 gradient-card rounded-2xl shadow-card border border-border">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 rounded-lg gradient-neural">
            <BookOpen className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-foreground">
            Referências Bibliográficas
          </h2>
        </div>
        <p className="text-muted-foreground">
          Material de apoio utilizado na elaboração deste mapa mental de neuroanatomia.
          As referências estão organizadas por categoria para facilitar a consulta.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {Object.entries(groupedReferences).map(([category, citations]) => (
          <Card key={category} className="border-border shadow-card hover:shadow-card-hover transition-shadow">
            <CardHeader>
              <CardTitle className="text-lg text-primary">{category}</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {citations.map((citation, index) => (
                  <li key={index} className="text-sm text-foreground/90 pl-4 border-l-2 border-primary/30">
                    {citation}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default References;
