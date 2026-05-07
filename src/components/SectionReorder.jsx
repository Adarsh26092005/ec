import { useState } from 'react';
import {
    DndContext,
    closestCenter,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
} from '@dnd-kit/core';
import {
    arrayMove,
    SortableContext,
    sortableKeyboardCoordinates,
    verticalListSortingStrategy,
    useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, ChevronDown, ChevronUp, ListOrdered } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const TYPE_COLORS = {
    title: 'bg-indigo-500/20 border-indigo-500/30 text-indigo-300',
    author: 'bg-blue-500/20 border-blue-500/30 text-blue-300',
    affiliation: 'bg-cyan-500/20 border-cyan-500/30 text-cyan-300',
    abstract: 'bg-purple-500/20 border-purple-500/30 text-purple-300',
    keywords: 'bg-pink-500/20 border-pink-500/30 text-pink-300',
    heading1: 'bg-orange-500/20 border-orange-500/30 text-orange-300',
    heading2: 'bg-amber-500/20 border-amber-500/30 text-amber-300',
    body: 'bg-slate-500/20 border-slate-500/30 text-slate-300',
    reference: 'bg-green-500/20 border-green-500/30 text-green-300',
    table: 'bg-teal-500/20 border-teal-500/30 text-teal-300',
    caption: 'bg-rose-500/20 border-rose-500/30 text-rose-300',
};

function SortableItem({ item }) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id: item.id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
        zIndex: isDragging ? 999 : 'auto',
    };

    const colorClass = TYPE_COLORS[item.type] || TYPE_COLORS.body;

    return (
        <div
            ref={setNodeRef}
            style={style}
            className={`flex items-center gap-3 p-3 rounded-xl border ${colorClass} bg-opacity-10 backdrop-blur-sm transition-all ${isDragging ? 'shadow-2xl scale-105' : 'hover:scale-[1.01]'
                }`}
        >
            <button
                {...attributes}
                {...listeners}
                className="cursor-grab active:cursor-grabbing text-slate-500 hover:text-slate-300 transition flex-shrink-0"
            >
                <GripVertical className="w-4 h-4" />
            </button>
            <span className="text-xs font-bold uppercase tracking-wider opacity-70 flex-shrink-0 w-20">
                {item.type}
            </span>
            <span className="text-xs flex-1 truncate opacity-90">
                {item.text}
            </span>
        </div>
    );
}

export default function SectionReorder({ elements, onReorder }) {
    const [open, setOpen] = useState(false);
    const [items, setItems] = useState(
        elements?.map((el, i) => ({ ...el, id: `item-${i}` })) || []
    );

    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    const handleDragEnd = (event) => {
        const { active, over } = event;
        if (active.id !== over?.id) {
            setItems((prev) => {
                const oldIndex = prev.findIndex(i => i.id === active.id);
                const newIndex = prev.findIndex(i => i.id === over.id);
                const reordered = arrayMove(prev, oldIndex, newIndex);
                onReorder?.(reordered);
                return reordered;
            });
        }
    };

    if (!elements || elements.length === 0) return null;

    return (
        <div className="bg-slate-800/60 backdrop-blur-md rounded-2xl border border-slate-700/50 overflow-hidden">
            <button
                onClick={() => setOpen(!open)}
                className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-slate-700/30 transition"
            >
                <div className="flex items-center gap-2">
                    <ListOrdered className="w-4 h-4 text-indigo-400" />
                    <span className="font-bold text-white text-sm">Reorder Sections</span>
                    <span className="text-xs text-slate-400 bg-slate-700/50 px-2 py-0.5 rounded-full">
                        {items.length} elements detected
                    </span>
                </div>
                {open
                    ? <ChevronUp className="w-4 h-4 text-slate-400" />
                    : <ChevronDown className="w-4 h-4 text-slate-400" />
                }
            </button>

            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                    >
                        <div className="px-5 pb-5 border-t border-slate-700/50 pt-4">
                            <p className="text-xs text-slate-400 mb-3 flex items-center gap-1">
                                <GripVertical className="w-3 h-3" />
                                Drag elements to reorder before formatting
                            </p>
                            <DndContext
                                sensors={sensors}
                                collisionDetection={closestCenter}
                                onDragEnd={handleDragEnd}
                            >
                                <SortableContext
                                    items={items.map(i => i.id)}
                                    strategy={verticalListSortingStrategy}
                                >
                                    <div className="flex flex-col gap-2 max-h-72 overflow-y-auto pr-1">
                                        {items.map(item => (
                                            <SortableItem key={item.id} item={item} />
                                        ))}
                                    </div>
                                </SortableContext>
                            </DndContext>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}