"use client";

import { AdminTitle } from "@/admin/components/AdminTitle";
import { useState, useMemo } from "react";
import {
  Users,
  Shield,
  UserPlus,
  Mail,
  Lock,
  Unlock,
  Trash2,
  PlusIcon,
  Search,
  ArrowUpDown,
  Filter,
} from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getUsersAction } from "@/admin/actions/get-users.action";
import {
  toggleUserStatusAction,
  deleteUserAction,
} from "@/admin/actions/users.action";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function AdminUsersPage() {
  const queryClient = useQueryClient();
  const searchParams = useSearchParams();
  const [loadingId, setLoadingId] = useState<string | null>(null);
  
  // Search and Filter State
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState(searchParams.get("role") || "all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("name-asc");

  // Update role filter when search params change
  useEffect(() => {
    const role = searchParams.get("role");
    if (role) {
      setRoleFilter(role);
    } else {
      setRoleFilter("all");
    }
  }, [searchParams]);

  const { data: users = [], isLoading } = useQuery({
    queryKey: ["users"],
    queryFn: getUsersAction,
  });

  const filteredUsers = useMemo(() => {
    return users
      .filter((user) => {
        const matchesSearch = 
          user.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.email.toLowerCase().includes(searchTerm.toLowerCase());
        
        const matchesRole = 
          roleFilter === "all" || 
          (roleFilter === "admin" && user.roles.includes("admin")) ||
          (roleFilter === "user" && !user.roles.includes("admin"));
        
        const matchesStatus = 
          statusFilter === "all" ||
          (statusFilter === "active" && user.isActive) ||
          (statusFilter === "blocked" && !user.isActive);

        return matchesSearch && matchesRole && matchesStatus;
      })
      .sort((a, b) => {
        if (sortBy === "name-asc") return a.fullName.localeCompare(b.fullName);
        if (sortBy === "name-desc") return b.fullName.localeCompare(a.fullName);
        if (sortBy === "newest") return new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime();
        return 0;
      });
  }, [users, searchTerm, roleFilter, statusFilter, sortBy]);

  const toggleStatusMutation = useMutation({
    mutationFn: async (id: string) => {
      const token = localStorage.getItem("token");
      const result = await toggleUserStatusAction(id, token);
      if (!result.ok) throw new Error(result.message);
      return result;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      setLoadingId(null);
    },
    onError: (error) => {
      setLoadingId(null);
      alert(error.message || "Error al cambiar estado del usuario");
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const token = localStorage.getItem("token");
      const result = await deleteUserAction(id, token);
      if (!result.ok) throw new Error(result.message);
      return result;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      setLoadingId(null);
    },
    onError: (error) => {
      setLoadingId(null);
      alert(error.message || "Error al eliminar el usuario");
    },
  });

  const handleToggleStatus = (id: string, isActive: boolean) => {
    if (
      confirm(
        `¿Estás seguro de que querés ${isActive ? "bloquear" : "activar"} a este usuario?`,
      )
    ) {
      setLoadingId(id);
      toggleStatusMutation.mutate(id);
    }
  };

  const handleDelete = (id: string) => {
    if (
      confirm(
        "¿Estás seguro de que querés ELIMINAR definitivamente a este usuario? Esta acción no se puede deshacer.",
      )
    ) {
      setLoadingId(id);
      deleteMutation.mutate(id);
    }
  };

  if (isLoading) {
    return (
      <>
        <div className="flex justify-between items-center mb-6">
          <AdminTitle
            title="Usuarios"
            subtitle="Gestión de usuarios registrados en la plataforma"
          />
        </div>
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
        </div>
      </>
    );
  }

  return (
    <>
      <div className="flex justify-between items-center mb-6">
        <AdminTitle
          title="Usuarios"
          subtitle="Gestión de usuarios registrados en la plataforma"
        />
        <Link href="/admin/users/new">
          <Button>
            <PlusIcon className="w-4 h-4 mr-2" />
            Nuevo Usuario
          </Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Total usuarios</p>
              <p className="text-2xl font-bold text-gray-900">{users.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-green-100 rounded-lg">
              <Shield className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Administradores</p>
              <p className="text-2xl font-bold text-gray-900">
                {users.filter((u) => u.roles.includes("admin")).length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-purple-100 rounded-lg">
              <UserPlus className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Activos</p>
              <p className="text-2xl font-bold text-gray-900">
                {users.filter((u) => u.isActive).length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* User List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-8">
        <div className="p-6 border-b border-gray-200">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <Users className="w-5 h-5 text-gray-400" />
              Lista de Usuarios
              <span className="ml-2 px-2 py-0.5 text-xs bg-gray-100 text-gray-500 rounded-full">
                {filteredUsers.length}
              </span>
            </h2>

            <div className="flex flex-wrap items-center gap-3">
              {/* Search */}
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Buscar por nombre o email..."
                  className="pl-9 bg-gray-50 border-gray-200"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              {/* Filters */}
              <div className="flex items-center gap-2">
                <Select value={roleFilter} onValueChange={setRoleFilter}>
                  <SelectTrigger className="w-[130px] bg-gray-50">
                    <Filter className="w-3.5 h-3.5 mr-2 text-gray-400" />
                    <SelectValue placeholder="Rol" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos los Roles</SelectItem>
                    <SelectItem value="admin">Administradores</SelectItem>
                    <SelectItem value="user">Usuarios</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-[130px] bg-gray-50">
                    <SelectValue placeholder="Estado" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Cualquier Estado</SelectItem>
                    <SelectItem value="active">Activos</SelectItem>
                    <SelectItem value="blocked">Bloqueados</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-[160px] bg-gray-50">
                    <ArrowUpDown className="w-3.5 h-3.5 mr-2 text-gray-400" />
                    <SelectValue placeholder="Ordenar por" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="name-asc">Nombre (A-Z)</SelectItem>
                    <SelectItem value="name-desc">Nombre (Z-A)</SelectItem>
                    <SelectItem value="newest">Más recientes</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </div>

        <div className="divide-y divide-gray-200">
          {filteredUsers.map((u) => {
            const isProcessing = loadingId === u.id;

            return (
              <div
                key={u.id}
                className={`p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between hover:bg-gray-50 transition-colors ${isProcessing ? "opacity-50 pointer-events-none" : ""}`}
              >
                <div className="flex items-center space-x-4 mb-4 sm:mb-0">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold flex-shrink-0">
                    {u.fullName.substring(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{u.fullName}</p>
                    <div className="flex items-center space-x-3 text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <Mail className="w-3.5 h-3.5" />
                        {u.email}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center flex-wrap gap-2 w-full sm:w-auto justify-end">
                  {u.roles.includes("admin") && (
                    <span className="px-2.5 py-1 text-xs font-medium bg-purple-100 text-purple-700 rounded-full">
                      Admin
                    </span>
                  )}
                  <span
                    className={`px-2.5 py-1 text-xs font-medium rounded-full ${
                      u.isActive
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {u.isActive ? "Activo" : "Bloqueado"}
                  </span>

                  {/* Acciones */}
                  <div className="flex items-center gap-2 ml-4">
                    <Button
                      variant="outline"
                      size="sm"
                      className={
                        u.isActive
                          ? "text-amber-600 hover:text-amber-700 hover:bg-amber-50"
                          : "text-green-600 hover:text-green-700 hover:bg-green-50"
                      }
                      onClick={() => handleToggleStatus(u.id, u.isActive)}
                      disabled={isProcessing}
                    >
                      {u.isActive ? (
                        <Lock className="w-4 h-4 mr-1" />
                      ) : (
                        <Unlock className="w-4 h-4 mr-1" />
                      )}
                      {u.isActive ? "Bloquear" : "Activar"}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      onClick={() => handleDelete(u.id)}
                      disabled={isProcessing}
                    >
                      <Trash2 className="w-4 h-4 mr-1" />
                      Eliminar
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
          {users.length === 0 && (
            <div className="p-6 text-center text-gray-500">
              No hay usuarios disponibles.
            </div>
          )}
        </div>
      </div>
    </>
  );
}
