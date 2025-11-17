import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { schools, students, getDeficienciaStats, getComprometimentoStats, getCadeiranteStats, getTransporteStats, getSchoolStats } from "../lib/mockData";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";
import { Button } from "./ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

const COLORS = ['#EE7219', '#2563eb', '#16a34a', '#ca8a04', '#dc2626', '#9333ea', '#0891b2'];

export function GeneralData() {
  const [currentSchoolIndex, setCurrentSchoolIndex] = useState(0);
  const deficienciaData = getDeficienciaStats();
  const comprometimentoData = getComprometimentoStats();
  const cadeiranteData = getCadeiranteStats();
  const transporteData = getTransporteStats();

  // Dados por escola
  const schoolsWithData = schools.filter(s => s.enviouRelatorio);
  const currentSchool = schoolsWithData[currentSchoolIndex];
  const currentSchoolStats = getSchoolStats(currentSchool.nome);
  
  // Estudantes da escola atual
  const currentSchoolStudents = students.filter(s => s.unidadeEducacao === currentSchool.nome);
  
  // Estatísticas detalhadas da escola atual
  const schoolDeficiencias: { [key: string]: number } = {};
  currentSchoolStudents.forEach(student => {
    schoolDeficiencias[student.deficiencia] = (schoolDeficiencias[student.deficiencia] || 0) + 1;
  });
  const schoolDeficienciaData = Object.entries(schoolDeficiencias).map(([name, value]) => ({ name, value }));
  
  const schoolComprometimentos: { [key: string]: number } = {};
  currentSchoolStudents.forEach(student => {
    schoolComprometimentos[student.comprometimento] = (schoolComprometimentos[student.comprometimento] || 0) + 1;
  });
  const schoolComprometimentoData = Object.entries(schoolComprometimentos).map(([name, value]) => ({ name, value }));

  const handlePrevSchool = () => {
    setCurrentSchoolIndex((prev) => (prev > 0 ? prev - 1 : schoolsWithData.length - 1));
  };

  const handleNextSchool = () => {
    setCurrentSchoolIndex((prev) => (prev < schoolsWithData.length - 1 ? prev + 1 : 0));
  };

  return (
    <div className="space-y-6">
      <div>
        <h2>Dados Gerais e Estatísticas</h2>
        <p className="text-muted-foreground">
          Análise completa dos dados de educação especial
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Distribuição por Deficiência</CardTitle>
            <CardDescription>Total de estudantes por tipo de deficiência</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={deficienciaData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => `${entry.value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {deficienciaData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Nível de Comprometimento</CardTitle>
            <CardDescription>Distribuição por grau de comprometimento</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={comprometimentoData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => `${entry.value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {comprometimentoData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Uso de Cadeira de Rodas</CardTitle>
            <CardDescription>Estudantes cadeirantes vs não cadeirantes</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={cadeiranteData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => `${entry.name}: ${entry.value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {cadeiranteData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Transporte Acessível</CardTitle>
            <CardDescription>Uso de transporte escolar acessível</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={transporteData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => `${entry.name}: ${entry.value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {transporteData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Dados Detalhados por Escola</CardTitle>
              <CardDescription>
                Escola {currentSchoolIndex + 1} de {schoolsWithData.length}
              </CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={handlePrevSchool}
                aria-label="Escola anterior"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={handleNextSchool}
                aria-label="Próxima escola"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center p-4 bg-muted rounded-lg">
            <h3 className="mb-1">{currentSchool.nome}</h3>
            <p className="text-sm text-muted-foreground">
              Enviado em {new Date(currentSchool.dataEnvio!).toLocaleDateString('pt-BR')}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl text-primary">{currentSchoolStats.total}</div>
              <p className="text-sm text-muted-foreground">Total de Alunos</p>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl text-blue-600">{currentSchoolStats.cadeirantes}</div>
              <p className="text-sm text-muted-foreground">Cadeirantes</p>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl text-green-600">{currentSchoolStats.transporte}</div>
              <p className="text-sm text-muted-foreground">Usa Transporte</p>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl text-purple-600">{currentSchoolStats.salaRecursos}</div>
              <p className="text-sm text-muted-foreground">Sala de Recursos</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <h4 className="mb-4">Deficiências na Escola</h4>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={schoolDeficienciaData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={(entry) => `${entry.value}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {schoolDeficienciaData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div>
              <h4 className="mb-4">Comprometimento na Escola</h4>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={schoolComprometimentoData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={(entry) => `${entry.value}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {schoolComprometimentoData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="p-4 border rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Alunos por Turno</p>
              <div className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span>Manhã:</span>
                  <span>{currentSchoolStudents.filter(s => s.turno === "Manhã").length}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Tarde:</span>
                  <span>{currentSchoolStudents.filter(s => s.turno === "Tarde").length}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Noite:</span>
                  <span>{currentSchoolStudents.filter(s => s.turno === "Noite").length}</span>
                </div>
              </div>
            </div>

            <div className="p-4 border rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Professores de Apoio</p>
              <div className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span>Manhã:</span>
                  <span>{currentSchoolStudents.filter(s => s.professorApoioManha).length}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Tarde:</span>
                  <span>{currentSchoolStudents.filter(s => s.professorApoioTarde).length}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Noite:</span>
                  <span>{currentSchoolStudents.filter(s => s.professorApoioNoite).length}</span>
                </div>
              </div>
            </div>

            <div className="p-4 border rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Informações Adicionais</p>
              <div className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span>Com Laudo:</span>
                  <span>{currentSchoolStudents.filter(s => s.laudo === "Sim").length}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>C.H. Reduzida:</span>
                  <span>{currentSchoolStudents.filter(s => s.cargaHorariaReduzida === "Sim").length}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Adaptação Aval.:</span>
                  <span>{currentSchoolStudents.filter(s => s.adaptacaoAvaliacaoExterna === "Sim").length}</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Resumo Geral</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Total de Estudantes:</span>
              <span>{students.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Escolas com Dados:</span>
              <span>{schoolsWithData.length}/{schools.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Atendidos em Sala de Recursos:</span>
              <span>{students.filter(s => s.atendidoSalaRecursos === "Sim").length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Com Adaptação de Avaliação:</span>
              <span>{students.filter(s => s.adaptacaoAvaliacaoExterna === "Sim").length}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Apoio Pedagógico</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Professor de Apoio Manhã:</span>
              <span>{students.filter(s => s.professorApoioManha).length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Professor de Apoio Tarde:</span>
              <span>{students.filter(s => s.professorApoioTarde).length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Professor de Apoio Noite:</span>
              <span>{students.filter(s => s.professorApoioNoite).length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Carga Horária Reduzida:</span>
              <span>{students.filter(s => s.cargaHorariaReduzida === "Sim").length}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Turnos</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Manhã:</span>
              <span>{students.filter(s => s.turno === "Manhã").length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Tarde:</span>
              <span>{students.filter(s => s.turno === "Tarde").length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Noite:</span>
              <span>{students.filter(s => s.turno === "Noite").length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Integral:</span>
              <span>{students.filter(s => s.turno === "Integral").length}</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}