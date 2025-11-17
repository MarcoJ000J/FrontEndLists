export interface Student {
  id: string;
  unidadeEducacao: string;
  estudante: string;
  grGrei: string;
  turno: string;
  laudo: string;
  deficiencia: string;
  comprometimento: string;
  nivelSuporte: string;
  cadeirante: string;
  professorApoioManha: string;
  professorApoioTarde: string;
  professorApoioNoite: string;
  atendidoSalaRecursos: string;
  nomeProfessorSalaRecursos: string;
  usuarioTransporteAcessivel: string;
  cargaHorariaReduzida: string;
  adaptacaoAvaliacaoExterna: string;
}

export interface School {
  nome: string;
  enviouRelatorio: boolean;
  dataEnvio?: string;
  totalAlunos: number;
}

export const schools: School[] = [
  { nome: "Escola Municipal João Silva", enviouRelatorio: true, dataEnvio: "2025-11-10", totalAlunos: 45 },
  { nome: "Escola Estadual Maria Santos", enviouRelatorio: true, dataEnvio: "2025-11-12", totalAlunos: 38 },
  { nome: "CEMEI Paulo Freire", enviouRelatorio: true, dataEnvio: "2025-11-08", totalAlunos: 28 },
  { nome: "Escola Municipal Ana Costa", enviouRelatorio: false, totalAlunos: 0 },
  { nome: "Colégio Estadual Pedro Alves", enviouRelatorio: true, dataEnvio: "2025-11-13", totalAlunos: 52 },
  { nome: "CEMEI Criança Feliz", enviouRelatorio: false, totalAlunos: 0 },
  { nome: "Escola Municipal Carlos Drummond", enviouRelatorio: true, dataEnvio: "2025-11-11", totalAlunos: 41 },
  { nome: "Escola Estadual Cecília Meireles", enviouRelatorio: true, dataEnvio: "2025-11-09", totalAlunos: 35 },
];

export const students: Student[] = [
  {
    id: "1",
    unidadeEducacao: "Escola Municipal João Silva",
    estudante: "Lucas Oliveira Santos",
    grGrei: "5º Ano",
    turno: "Manhã",
    laudo: "Sim",
    deficiencia: "TEA - Transtorno do Espectro Autista",
    comprometimento: "Leve",
    nivelSuporte: "Nível 1",
    cadeirante: "Não",
    professorApoioManha: "Maria José Silva",
    professorApoioTarde: "",
    professorApoioNoite: "",
    atendidoSalaRecursos: "Sim",
    nomeProfessorSalaRecursos: "Ana Paula Rodrigues",
    usuarioTransporteAcessivel: "Não",
    cargaHorariaReduzida: "Não",
    adaptacaoAvaliacaoExterna: "Sim"
  },
  {
    id: "2",
    unidadeEducacao: "Escola Municipal João Silva",
    estudante: "Mariana Costa Lima",
    grGrei: "3º Ano",
    turno: "Tarde",
    laudo: "Sim",
    deficiencia: "Deficiência Física",
    comprometimento: "Moderado",
    nivelSuporte: "Nível 2",
    cadeirante: "Sim",
    professorApoioManha: "",
    professorApoioTarde: "Carlos Eduardo Mendes",
    professorApoioNoite: "",
    atendidoSalaRecursos: "Sim",
    nomeProfessorSalaRecursos: "Beatriz Santos",
    usuarioTransporteAcessivel: "Sim",
    cargaHorariaReduzida: "Não",
    adaptacaoAvaliacaoExterna: "Sim"
  },
  {
    id: "3",
    unidadeEducacao: "Escola Estadual Maria Santos",
    estudante: "Pedro Henrique Almeida",
    grGrei: "7º Ano",
    turno: "Manhã",
    laudo: "Sim",
    deficiencia: "Deficiência Intelectual",
    comprometimento: "Leve",
    nivelSuporte: "Nível 1",
    cadeirante: "Não",
    professorApoioManha: "Juliana Ferreira",
    professorApoioTarde: "",
    professorApoioNoite: "",
    atendidoSalaRecursos: "Sim",
    nomeProfessorSalaRecursos: "Roberto Carlos Lima",
    usuarioTransporteAcessivel: "Não",
    cargaHorariaReduzida: "Sim",
    adaptacaoAvaliacaoExterna: "Sim"
  },
  {
    id: "4",
    unidadeEducacao: "Escola Estadual Maria Santos",
    estudante: "Sofia Martins Ribeiro",
    grGrei: "9º Ano",
    turno: "Tarde",
    laudo: "Sim",
    deficiencia: "Deficiência Auditiva",
    comprometimento: "Severo",
    nivelSuporte: "Nível 3",
    cadeirante: "Não",
    professorApoioManha: "",
    professorApoioTarde: "Fernanda Lima Santos",
    professorApoioNoite: "",
    atendidoSalaRecursos: "Sim",
    nomeProfessorSalaRecursos: "Paula Regina Dias",
    usuarioTransporteAcessivel: "Não",
    cargaHorariaReduzida: "Não",
    adaptacaoAvaliacaoExterna: "Sim"
  },
  {
    id: "5",
    unidadeEducacao: "CEMEI Paulo Freire",
    estudante: "Gabriel Silva Souza",
    grGrei: "Maternal II",
    turno: "Manhã",
    laudo: "Sim",
    deficiencia: "TEA - Transtorno do Espectro Autista",
    comprometimento: "Moderado",
    nivelSuporte: "Nível 2",
    cadeirante: "Não",
    professorApoioManha: "Carla Cristina Rocha",
    professorApoioTarde: "",
    professorApoioNoite: "",
    atendidoSalaRecursos: "Sim",
    nomeProfessorSalaRecursos: "Marcia Aparecida Costa",
    usuarioTransporteAcessivel: "Não",
    cargaHorariaReduzida: "Sim",
    adaptacaoAvaliacaoExterna: "Não"
  },
  {
    id: "6",
    unidadeEducacao: "CEMEI Paulo Freire",
    estudante: "Isabella Santos Oliveira",
    grGrei: "Pré I",
    turno: "Tarde",
    laudo: "Sim",
    deficiencia: "Síndrome de Down",
    comprometimento: "Leve",
    nivelSuporte: "Nível 1",
    cadeirante: "Não",
    professorApoioManha: "",
    professorApoioTarde: "Luciana Maria Gomes",
    professorApoioNoite: "",
    atendidoSalaRecursos: "Sim",
    nomeProfessorSalaRecursos: "Sandra Regina Pereira",
    usuarioTransporteAcessivel: "Não",
    cargaHorariaReduzida: "Não",
    adaptacaoAvaliacaoExterna: "Não"
  },
  {
    id: "7",
    unidadeEducacao: "Colégio Estadual Pedro Alves",
    estudante: "Miguel Ferreira Costa",
    grGrei: "1º Ano EM",
    turno: "Manhã",
    laudo: "Sim",
    deficiencia: "Deficiência Visual",
    comprometimento: "Severo",
    nivelSuporte: "Nível 3",
    cadeirante: "Não",
    professorApoioManha: "Ricardo Alves Nascimento",
    professorApoioTarde: "",
    professorApoioNoite: "",
    atendidoSalaRecursos: "Sim",
    nomeProfessorSalaRecursos: "Vanessa Cristina Luz",
    usuarioTransporteAcessivel: "Sim",
    cargaHorariaReduzida: "Não",
    adaptacaoAvaliacaoExterna: "Sim"
  },
  {
    id: "8",
    unidadeEducacao: "Colégio Estadual Pedro Alves",
    estudante: "Alice Rodrigues Pereira",
    grGrei: "2º Ano EM",
    turno: "Tarde",
    laudo: "Sim",
    deficiencia: "TEA - Transtorno do Espectro Autista",
    comprometimento: "Leve",
    nivelSuporte: "Nível 1",
    cadeirante: "Não",
    professorApoioManha: "",
    professorApoioTarde: "Patricia Santos Moura",
    professorApoioNoite: "",
    atendidoSalaRecursos: "Não",
    nomeProfessorSalaRecursos: "",
    usuarioTransporteAcessivel: "Não",
    cargaHorariaReduzida: "Não",
    adaptacaoAvaliacaoExterna: "Sim"
  },
  {
    id: "9",
    unidadeEducacao: "Escola Municipal Carlos Drummond",
    estudante: "Enzo Alves Martins",
    grGrei: "4º Ano",
    turno: "Manhã",
    laudo: "Sim",
    deficiencia: "TDAH",
    comprometimento: "Moderado",
    nivelSuporte: "Nível 2",
    cadeirante: "Não",
    professorApoioManha: "Claudia Regina Silva",
    professorApoioTarde: "",
    professorApoioNoite: "",
    atendidoSalaRecursos: "Sim",
    nomeProfessorSalaRecursos: "Daniela Souza Lima",
    usuarioTransporteAcessivel: "Não",
    cargaHorariaReduzida: "Não",
    adaptacaoAvaliacaoExterna: "Sim"
  },
  {
    id: "10",
    unidadeEducacao: "Escola Municipal Carlos Drummond",
    estudante: "Valentina Lima Santos",
    grGrei: "6º Ano",
    turno: "Tarde",
    laudo: "Sim",
    deficiencia: "Deficiência Física",
    comprometimento: "Leve",
    nivelSuporte: "Nível 1",
    cadeirante: "Sim",
    professorApoioManha: "",
    professorApoioTarde: "Eduardo Henrique Costa",
    professorApoioNoite: "",
    atendidoSalaRecursos: "Não",
    nomeProfessorSalaRecursos: "",
    usuarioTransporteAcessivel: "Sim",
    cargaHorariaReduzida: "Não",
    adaptacaoAvaliacaoExterna: "Não"
  },
  {
    id: "11",
    unidadeEducacao: "Escola Estadual Cecília Meireles",
    estudante: "Heitor Costa Ribeiro",
    grGrei: "8º Ano",
    turno: "Manhã",
    laudo: "Sim",
    deficiencia: "Deficiência Intelectual",
    comprometimento: "Moderado",
    nivelSuporte: "Nível 2",
    cadeirante: "Não",
    professorApoioManha: "Gabriela Alves Rocha",
    professorApoioTarde: "",
    professorApoioNoite: "",
    atendidoSalaRecursos: "Sim",
    nomeProfessorSalaRecursos: "Helena Maria Dias",
    usuarioTransporteAcessivel: "Não",
    cargaHorariaReduzida: "Sim",
    adaptacaoAvaliacaoExterna: "Sim"
  },
  {
    id: "12",
    unidadeEducacao: "Escola Estadual Cecília Meireles",
    estudante: "Laura Oliveira Gomes",
    grGrei: "9º Ano",
    turno: "Tarde",
    laudo: "Sim",
    deficiencia: "Deficiência Auditiva",
    comprometimento: "Moderado",
    nivelSuporte: "Nível 2",
    cadeirante: "Não",
    professorApoioManha: "",
    professorApoioTarde: "Igor Henrique Lopes",
    professorApoioNoite: "",
    atendidoSalaRecursos: "Sim",
    nomeProfessorSalaRecursos: "Jéssica Fernandes Castro",
    usuarioTransporteAcessivel: "Não",
    cargaHorariaReduzida: "Não",
    adaptacaoAvaliacaoExterna: "Sim"
  },
];

export const getDeficienciaStats = () => {
  const deficiencias: { [key: string]: number } = {};
  students.forEach(student => {
    deficiencias[student.deficiencia] = (deficiencias[student.deficiencia] || 0) + 1;
  });
  return Object.entries(deficiencias).map(([name, value]) => ({ name, value }));
};

export const getComprometimentoStats = () => {
  const comprometimentos: { [key: string]: number } = {};
  students.forEach(student => {
    comprometimentos[student.comprometimento] = (comprometimentos[student.comprometimento] || 0) + 1;
  });
  return Object.entries(comprometimentos).map(([name, value]) => ({ name, value }));
};

export const getCadeiranteStats = () => {
  const cadeirantes = students.filter(s => s.cadeirante === "Sim").length;
  const naoCadeirantes = students.filter(s => s.cadeirante === "Não").length;
  return [
    { name: "Cadeirantes", value: cadeirantes },
    { name: "Não Cadeirantes", value: naoCadeirantes }
  ];
};

export const getTransporteStats = () => {
  const usaTransporte = students.filter(s => s.usuarioTransporteAcessivel === "Sim").length;
  const naoUsaTransporte = students.filter(s => s.usuarioTransporteAcessivel === "Não").length;
  return [
    { name: "Usa Transporte", value: usaTransporte },
    { name: "Não Usa", value: naoUsaTransporte }
  ];
};

export const getSchoolStats = (schoolName: string) => {
  const schoolStudents = students.filter(s => s.unidadeEducacao === schoolName);
  return {
    total: schoolStudents.length,
    cadeirantes: schoolStudents.filter(s => s.cadeirante === "Sim").length,
    transporte: schoolStudents.filter(s => s.usuarioTransporteAcessivel === "Sim").length,
    salaRecursos: schoolStudents.filter(s => s.atendidoSalaRecursos === "Sim").length,
  };
};
