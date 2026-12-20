import { DndContext, KeyboardSensor, PointerSensor, closestCenter, useSensor, useSensors } from '@dnd-kit/core'
import { SortableContext, arrayMove, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'

function Row({ item, onRemove }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: item.uid })
  return (
    <li
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={`flex items-center gap-3 rounded-lg border border-slate-700 bg-brandBg p-3 ${isDragging ? 'z-10 opacity-80 shadow-lg' : ''}`}
    >
      <button
        type="button"
        aria-label={`Reorder ${item.name}. Press space, then use arrow keys to move.`}
        className="flex min-h-11 min-w-11 cursor-grab touch-none items-center justify-center rounded-lg text-brandMuted hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-brandAccent"
        {...attributes}
        {...listeners}
      >
        <span aria-hidden="true">⠿</span>
      </button>
      <div className="min-w-0 flex-1">
        <p className="truncate font-medium">{item.name}</p>
        <p className="text-sm text-brandMuted">{item.sets} sets × {item.reps} reps</p>
      </div>
      <button
        type="button"
        onClick={() => onRemove(item.uid)}
        aria-label={`Remove ${item.name}`}
        className="min-h-11 rounded-lg px-3 text-sm font-semibold text-red-400 hover:text-red-300 focus:outline-none focus:ring-2 focus:ring-brandAccent"
      >
        Remove
      </button>
    </li>
  )
}

/** Drag-and-drop (mouse, touch and keyboard) ordering of a routine's exercises. */
export default function SortableExerciseList({ items, onReorder, onRemove }) {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  )

  const handleDragEnd = ({ active, over }) => {
    if (!over || active.id === over.id) return
    const from = items.findIndex((i) => i.uid === active.id)
    const to = items.findIndex((i) => i.uid === over.id)
    onReorder(arrayMove(items, from, to))
  }

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <SortableContext items={items.map((i) => i.uid)} strategy={verticalListSortingStrategy}>
        <ol aria-label="Exercises in this routine, in order" className="space-y-2">
          {items.map((item) => (
            <Row key={item.uid} item={item} onRemove={onRemove} />
          ))}
        </ol>
      </SortableContext>
    </DndContext>
  )
}
