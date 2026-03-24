import { AdminTitle } from "@/admin/components/AdminTitle";
import { getSettingsAction } from "@/admin/actions/get-settings.action";
import {
  HelpCircle,
  BookOpen,
  MessageCircle,
  Lightbulb,
  Phone,
  Mail,
  ExternalLink,
} from "lucide-react";

const FAQ_ITEMS = [
  {
    question: "¿Cómo agrego un nuevo producto?",
    answer:
      "Ve a la sección 'Productos' en el menú lateral, haz clic en 'Nuevo Producto', completa el formulario con los datos del producto (nombre, precio, categoría, imágenes) y haz clic en 'Guardar'.",
  },
  {
    question: "¿Cómo cambio el precio de un producto?",
    answer:
      "Busca el producto en la lista de productos, haz clic en el ícono de editar (lápiz), modifica el precio en el formulario y guarda los cambios.",
  },
  {
    question: "¿Cómo subo imágenes de productos?",
    answer:
      "Al crear o editar un producto, encontrarás la zona de subida de imágenes en la barra lateral derecha. Puedes arrastrar las imágenes o hacer clic para seleccionarlas desde tu equipo.",
  },
  {
    question: "¿Qué categorías de productos existen?",
    answer:
      "Las categorías disponibles son: Ropa y Accesorios, Cosmética y Cuidado Personal, Regalos Personalizados e Impresos y Fotocopias. Puedes filtrar por categoría desde el menú lateral.",
  },
  {
    question: "¿Cómo manejo el stock?",
    answer:
      "Al editar un producto, puedes actualizar la cantidad de stock disponible. Los productos con bajo stock (menos de 5 unidades) se mostrarán con un indicador amarillo.",
  },
];

const HELP_CARDS = [
  {
    icon: BookOpen,
    title: "Guía de inicio",
    description: "Aprende los conceptos básicos para administrar tu tienda.",
    color: "bg-blue-100 text-blue-600",
  },
  {
    icon: Lightbulb,
    title: "Consejos útiles",
    description: "Tips para optimizar la gestión de tu inventario.",
    color: "bg-yellow-100 text-yellow-600",
  },
  {
    icon: MessageCircle,
    title: "Soporte técnico",
    description: "Contacta al equipo de desarrollo para resolver problemas.",
    color: "bg-green-100 text-green-600",
  },
];

export default async function AdminHelpPage() {
  const settings = await getSettingsAction();
  const phone = settings?.storePhone || "+54 11 1234-5678";
  const phoneNumeric = phone.replace(/[^\d+]/g, "");

  return (
    <>
      <AdminTitle
        title="Centro de Ayuda"
        subtitle="Encuentra respuestas y obtén soporte para tu tienda"
      />

      {/* Help Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {HELP_CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
            >
              <div className={`p-3 rounded-lg ${card.color} w-fit mb-4`}>
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">{card.title}</h3>
              <p className="text-sm text-gray-500">{card.description}</p>
            </div>
          );
        })}
      </div>

      {/* FAQ */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
        <div className="flex items-center space-x-2 mb-6">
          <HelpCircle className="w-5 h-5 text-blue-600" />
          <h2 className="text-lg font-semibold text-gray-900">
            Preguntas frecuentes
          </h2>
        </div>

        <div className="space-y-4">
          {FAQ_ITEMS.map((faq) => (
            <details
              key={faq.question}
              className="group border border-gray-200 rounded-lg"
            >
              <summary className="flex items-center justify-between p-4 cursor-pointer hover:bg-gray-50 transition-colors rounded-lg">
                <span className="font-medium text-gray-900 text-sm">
                  {faq.question}
                </span>
                <span className="text-gray-400 group-open:rotate-180 transition-transform">
                  ▼
                </span>
              </summary>
              <div className="px-4 pb-4 text-sm text-gray-600 leading-relaxed">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>
      </div>

      {/* Contact */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-2">
          ¿Necesitas más ayuda?
        </h2>
        <p className="text-gray-600 mb-4 text-sm">
          No dudes en contactar al equipo de soporte para resolver cualquier
          duda.
        </p>
        <div className="flex flex-wrap gap-4">
          <a
            href={`tel:${phoneNumeric}`}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <Phone className="w-4 h-4" />
            Llamar
          </a>
          <a
            href="mailto:soporte@tienda.com"
            className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <Mail className="w-4 h-4" />
            Enviar email
          </a>
          <a
            href={`https://wa.me/${phoneNumeric.replace("+", "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
            WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
