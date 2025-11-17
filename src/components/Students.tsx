import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Badge } from "./ui/badge";
import { students } from "../lib/mockData";
import { Search, Users } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

export function Students() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSchool, setSelectedSchool] = useState<string>("all");
  const [selectedDeficiency, setSelectedDeficiency] = useState<string>("all");

  // Get unique schools and deficiencies for filters
  const uniqueSchools = Array.from(new Set(students.map(s => s.unidadeEducacao))).sort();
  const uniqueDeficiencies = Array.from(new Set(students.map(s => s.deficiencia))).sort();

  const filteredStudents = students.filter(student => {
    const matchesSearch = 
      student.estudante.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.unidadeEducacao.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.deficiencia.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesSchool = selectedSchool === "all" || student.unidadeEducacao === selectedSchool;
    const matchesDeficiency = selectedDeficiency === "all" || student.deficiencia === selectedDeficiency;

    return matchesSearch && matchesSchool && matchesDeficiency;
  });

  return (
    <div className="space-y-6">
      <div>
        <h2>Informações dos Alunos</h2>
        <p className="text-muted-foreground">
          Base de dados completa com informações dos estudantes
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Pesquisa e Filtros</CardTitle>
          <CardDescription>
            Busque por nome, escola ou deficiência
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Buscar por nome, escola ou deficiência..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={selectedSchool} onValueChange={setSelectedSchool}>
              <SelectTrigger className="w-full lg:w-[280px]">
                <SelectValue placeholder="Filtrar por escola" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas as escolas</SelectItem>
                {uniqueSchools.map(school => (
                  <SelectItem key={school} value={school}>{school}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={selectedDeficiency} onValueChange={setSelectedDeficiency}>
              <SelectTrigger className="w-full lg:w-[280px]">
                <SelectValue placeholder="Filtrar por deficiência" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas as deficiências</SelectItem>
                {uniqueDeficiencies.map(def => (
                  <SelectItem key={def} value={def}>{def}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Users className="h-4 w-4" />
            <span>
              Mostrando {filteredStudents.length} de {students.length} estudantes
            </span>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Lista de Estudantes</CardTitle>
          <CardDescription>
            Dados detalhados de cada estudante
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Estudante</TableHead>
                  <TableHead>Unidade</TableHead>
                  <TableHead>Série</TableHead>
                  <TableHead>Turno</TableHead>
                  <TableHead>Deficiência</TableHead>
                  <TableHead>Comprometimento</TableHead>
                  <TableHead>Cadeirante</TableHead>
                  <TableHead>Transporte</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredStudents.length > 0 ? (
                  filteredStudents.map((student) => (
                    <TableRow key={student.id}>
                      <TableCell>{student.estudante}</TableCell>
                      <TableCell className="max-w-[200px] truncate">
                        {student.unidadeEducacao}
                      </TableCell>
                      <TableCell>{student.grGrei}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{student.turno}</Badge>
                      </TableCell>
                      <TableCell className="max-w-[180px] truncate">
                        {student.deficiencia}
                      </TableCell>
                      <TableCell>
                        <Badge 
                          variant={
                            student.comprometimento === "Leve" ? "default" :
                            student.comprometimento === "Moderado" ? "secondary" :
                            "destructive"
                          }
                        >
                          {student.comprometimento}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {student.cadeirante === "Sim" ? (
                          <Badge className="bg-blue-600 hover:bg-blue-700">Sim</Badge>
                        ) : (
                          <Badge variant="outline">Não</Badge>
                        )}
                      </TableCell>
                      <TableCell>
                        {student.usuarioTransporteAcessivel === "Sim" ? (
                          <Badge className="bg-green-600 hover:bg-green-700">Sim</Badge>
                        ) : (
                          <Badge variant="outline">Não</Badge>
                        )}
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                      Nenhum estudante encontrado com os filtros aplicados
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {filteredStudents.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredStudents.slice(0, 4).map((student) => (
            <Card key={student.id}>
              <CardHeader>
                <CardTitle className="text-base">{student.estudante}</CardTitle>
                <CardDescription>{student.unidadeEducacao}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-muted-foreground">Série/Turma:</p>
                    <p>{student.grGrei}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Turno:</p>
                    <p>{student.turno}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-muted-foreground">Deficiência:</p>
                    <p>{student.deficiencia}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Nível de Suporte:</p>
                    <p>{student.nivelSuporte}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Laudo:</p>
                    <Badge variant={student.laudo === "Sim" ? "default" : "outline"}>
                      {student.laudo}
                    </Badge>
                  </div>
                  <div className="col-span-2">
                    <p className="text-muted-foreground">Sala de Recursos:</p>
                    <p>{student.atendidoSalaRecursos === "Sim" ? `Sim - ${student.nomeProfessorSalaRecursos}` : "Não"}</p>
                  </div>
                  {student.professorApoioManha && (
                    <div className="col-span-2">
                      <p className="text-muted-foreground">Professor de Apoio (Manhã):</p>
                      <p>{student.professorApoioManha}</p>
                    </div>
                  )}
                  {student.professorApoioTarde && (
                    <div className="col-span-2">
                      <p className="text-muted-foreground">Professor de Apoio (Tarde):</p>
                      <p>{student.professorApoioTarde}</p>
                    </div>
                  )}
                  <div>
                    <p className="text-muted-foreground">Cadeirante:</p>
                    <Badge variant={student.cadeirante === "Sim" ? "default" : "outline"}>
                      {student.cadeirante}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Transporte:</p>
                    <Badge variant={student.usuarioTransporteAcessivel === "Sim" ? "default" : "outline"}>
                      {student.usuarioTransporteAcessivel}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-muted-foreground">C.H. Reduzida:</p>
                    <Badge variant={student.cargaHorariaReduzida === "Sim" ? "default" : "outline"}>
                      {student.cargaHorariaReduzida}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Adaptação Aval.:</p>
                    <Badge variant={student.adaptacaoAvaliacaoExterna === "Sim" ? "default" : "outline"}>
                      {student.adaptacaoAvaliacaoExterna}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
