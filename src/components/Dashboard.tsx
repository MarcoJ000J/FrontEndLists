import { useState } from "react";
import { Overview } from "./Overview";
import { GeneralData } from "./GeneralData";
import { Schools } from "./Schools";
import { Students } from "./Students";
import { Button } from "./ui/button";
import { Moon, Sun, LogOut, LayoutDashboard, BarChart3, Building2, Users } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import logoLight from "figma:asset/15b0574065243d2e12501b5ac810a4d44ebe9cde.png";
import logoDark from "figma:asset/21e6ce7af848ffabb8ed477ec0b9f103bd256a07.png";

interface DashboardProps {
  onLogout: () => void;
  theme: "light" | "dark";
  toggleTheme: () => void;
}

export function Dashboard({ onLogout, theme, toggleTheme }: DashboardProps) {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b bg-card sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img 
                src={theme === "light" ? logoLight : logoDark} 
                alt="Logo Prefeitura de Niterói - Educação" 
                className="h-12 w-auto"
              />
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={toggleTheme}
                aria-label="Toggle theme"
              >
                {theme === "light" ? (
                  <Moon className="h-5 w-5" />
                ) : (
                  <Sun className="h-5 w-5" />
                )}
              </Button>
              <Button
                variant="outline"
                onClick={onLogout}
                className="gap-2"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Sair</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 h-auto">
            <TabsTrigger value="overview" className="gap-2 py-3">
              <LayoutDashboard className="h-4 w-4" />
              <span className="hidden sm:inline">Visão Geral</span>
              <span className="sm:hidden">Início</span>
            </TabsTrigger>
            <TabsTrigger value="general" className="gap-2 py-3">
              <BarChart3 className="h-4 w-4" />
              <span className="hidden sm:inline">Dados Gerais</span>
              <span className="sm:hidden">Dados</span>
            </TabsTrigger>
            <TabsTrigger value="schools" className="gap-2 py-3">
              <Building2 className="h-4 w-4" />
              <span>Escolas</span>
            </TabsTrigger>
            <TabsTrigger value="students" className="gap-2 py-3">
              <Users className="h-4 w-4" />
              <span>Alunos</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <Overview />
          </TabsContent>

          <TabsContent value="general" className="space-y-4">
            <GeneralData />
          </TabsContent>

          <TabsContent value="schools" className="space-y-4">
            <Schools />
          </TabsContent>

          <TabsContent value="students" className="space-y-4">
            <Students />
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="border-t bg-card">
        <div className="container mx-auto px-4 py-4">
          <p className="text-center text-sm text-muted-foreground">
            Sistema de Gestão Escolar - Educação Especial © 2025
          </p>
        </div>
      </footer>
    </div>
  );
}