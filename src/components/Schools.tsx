import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Badge } from "./ui/badge";
import { schools } from "../lib/mockData";
import { CheckCircle2, XCircle, Calendar } from "lucide-react";

export function Schools() {
  const schoolsWithReports = schools.filter(s => s.enviouRelatorio);
  const schoolsWithoutReports = schools.filter(s => !s.enviouRelatorio);

  return (
    <div className="space-y-6">
      <div>
        <h2>Status das Escolas</h2>
        <p className="text-muted-foreground">
          Acompanhamento de envio de relatórios por unidade educacional
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{schools.length}</div>
            <p className="text-xs text-muted-foreground">
              Unidades educacionais
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Enviados</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{schoolsWithReports.length}</div>
            <p className="text-xs text-muted-foreground">
              {Math.round((schoolsWithReports.length / schools.length) * 100)}% concluído
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Pendentes</CardTitle>
            <XCircle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{schoolsWithoutReports.length}</div>
            <p className="text-xs text-muted-foreground">
              Aguardando envio
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Lista Completa de Escolas</CardTitle>
          <CardDescription>
            Status de envio de relatórios e total de alunos por escola
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Unidade Educacional</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Data de Envio</TableHead>
                  <TableHead className="text-right">Total de Alunos</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {schools.map((school) => (
                  <TableRow key={school.nome}>
                    <TableCell>{school.nome}</TableCell>
                    <TableCell>
                      {school.enviouRelatorio ? (
                        <Badge className="bg-green-600 hover:bg-green-700">
                          <CheckCircle2 className="w-3 h-3 mr-1" />
                          Enviado
                        </Badge>
                      ) : (
                        <Badge variant="destructive">
                          <XCircle className="w-3 h-3 mr-1" />
                          Pendente
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell>
                      {school.dataEnvio ? (
                        new Date(school.dataEnvio).toLocaleDateString('pt-BR', {
                          day: '2-digit',
                          month: '2-digit',
                          year: 'numeric'
                        })
                      ) : (
                        <span className="text-muted-foreground">-</span>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      {school.enviouRelatorio ? school.totalAlunos : '-'}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Escolas com Relatórios Enviados</CardTitle>
            <CardDescription>
              {schoolsWithReports.length} unidades com dados atualizados
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {schoolsWithReports.map((school) => (
                <div key={school.nome} className="flex items-start gap-3 p-3 border rounded-lg">
                  <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm">{school.nome}</p>
                    <p className="text-xs text-muted-foreground">
                      Enviado em {new Date(school.dataEnvio!).toLocaleDateString('pt-BR')} • {school.totalAlunos} alunos
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Escolas Pendentes</CardTitle>
            <CardDescription>
              {schoolsWithoutReports.length} unidades aguardando envio
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {schoolsWithoutReports.length > 0 ? (
                schoolsWithoutReports.map((school) => (
                  <div key={school.nome} className="flex items-start gap-3 p-3 border rounded-lg border-destructive/20">
                    <XCircle className="w-5 h-5 text-destructive mt-0.5 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm">{school.nome}</p>
                      <p className="text-xs text-muted-foreground">
                        Aguardando envio de dados
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <CheckCircle2 className="w-12 h-12 mx-auto mb-2 text-green-600" />
                  <p>Todas as escolas enviaram seus relatórios!</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
