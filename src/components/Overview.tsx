import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { schools, students } from "../lib/mockData";
import { Building2, Users, CheckCircle2, XCircle } from "lucide-react";

export function Overview() {
  const schoolsWithReports = schools.filter(s => s.enviouRelatorio).length;
  const schoolsWithoutReports = schools.filter(s => !s.enviouRelatorio).length;
  const totalStudents = students.length;

  // Top 3 deficiências mais comuns
  const deficienciaCount: { [key: string]: number } = {};
  students.forEach(student => {
    deficienciaCount[student.deficiencia] = (deficienciaCount[student.deficiencia] || 0) + 1;
  });
  const topDeficiencias = Object.entries(deficienciaCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);

  return (
    <div className="space-y-6">
      <div>
        <h2>Visão Geral do Sistema</h2>
        <p className="text-muted-foreground">
          Resumo consolidado dos dados de educação especial
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total de Escolas</CardTitle>
            <Building2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{schools.length}</div>
            <p className="text-xs text-muted-foreground">
              Unidades educacionais cadastradas
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Relatórios Enviados</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{schoolsWithReports}</div>
            <p className="text-xs text-muted-foreground">
              {Math.round((schoolsWithReports / schools.length) * 100)}% do total
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Pendentes</CardTitle>
            <XCircle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{schoolsWithoutReports}</div>
            <p className="text-xs text-muted-foreground">
              Aguardando envio
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total de Estudantes</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{totalStudents}</div>
            <p className="text-xs text-muted-foreground">
              Com necessidades especiais
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Escolas com Relatórios Recentes</CardTitle>
            <CardDescription>Últimas 5 escolas que enviaram dados</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {schools
                .filter(s => s.enviouRelatorio)
                .sort((a, b) => (b.dataEnvio || "").localeCompare(a.dataEnvio || ""))
                .slice(0, 5)
                .map((school) => (
                  <div key={school.nome} className="flex items-center justify-between border-b pb-3 last:border-0 last:pb-0">
                    <div className="flex-1">
                      <p className="text-sm">{school.nome}</p>
                      <p className="text-xs text-muted-foreground">
                        Enviado em {new Date(school.dataEnvio!).toLocaleDateString('pt-BR')}
                      </p>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {school.totalAlunos} alunos
                    </div>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Deficiências Mais Comuns</CardTitle>
            <CardDescription>Top 3 deficiências registradas</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topDeficiencias.map(([deficiencia, count], index) => {
                const percentage = Math.round((count / totalStudents) * 100);
                return (
                  <div key={deficiencia} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="flex items-center justify-center w-6 h-6 rounded-full bg-primary/10 text-primary text-xs">
                          {index + 1}
                        </div>
                        <span className="text-sm">{deficiencia}</span>
                      </div>
                      <span className="text-sm">{count} ({percentage}%)</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className="bg-primary h-2 rounded-full transition-all"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
