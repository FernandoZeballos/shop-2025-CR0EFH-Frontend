"use client";

import { useRef } from "react";
import { Tag, X, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Props {
  tags: string[];
  addTag: (tag: string) => void;
  removeTag: (tag: string) => void;
}

export const ProductTagsZone = ({ tags, addTag, removeTag }: Props) => {
  const labelInputRef = useRef<HTMLInputElement>(null);

  const handleAddTag = () => {
    const newTag = labelInputRef.current?.value.trim();
    if (newTag) {
      addTag(newTag);
      labelInputRef.current!.value = "";
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-6">
      <h2 className="text-xl font-semibold text-slate-800 mb-6">Etiquetas</h2>
      
      <div className="flex flex-wrap gap-2 mb-4">
        {tags.map(tag => (
          <span key={tag} className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-green-100 text-green-800 border border-green-200 transition-all hover:bg-green-200">
            <Tag className="h-3 w-3 mr-1" />
            {tag}
            <button 
              type="button" 
              onClick={() => removeTag(tag)} 
              className="ml-2 text-green-600 hover:text-green-800 transition-colors"
            >
              <X className="h-3 w-3" />
            </button>
          </span>
        ))}
      </div>

      <div className="flex gap-2">
        <input 
          ref={labelInputRef}
          type="text" 
          placeholder="Añadir etiqueta..." 
          className="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 transition-all" 
          onKeyDown={e => e.key === "Enter" && (e.preventDefault(), handleAddTag())}
        />
        <Button type="button" onClick={handleAddTag}>
          <Plus className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};
