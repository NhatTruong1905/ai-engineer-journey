'use client';
import { ReactFlow, Background, Controls, MiniMap, type Node, type Edge } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { type Topic, stages, stageTopics, topics } from '@/lib/curriculum';
import { topicStatus } from '@/lib/domain';
import { statusLabels } from '@/lib/schema';
import { useJourney } from './journey-provider';

export default function RoadmapGraph({
  visible,
  onSelect,
}: {
  visible: Topic[];
  onSelect: (id: string) => void;
}) {
  const { state } = useJourney();
  const nodes: Node[] = visible.map((topic) => {
    const stage = stages.find((s) => s.id === topic.stageId)!;
    const index = stageTopics(stage.id).findIndex((t) => t.id === topic.id);
    const base =
      stage.id === 's4b' ? 3 : stages.indexOf(stage) - (stages.indexOf(stage) > 4 ? 1 : 0);
    const status = topicStatus(state, topic.id);
    return {
      id: topic.id,
      position: { x: stage.id === 's4b' ? 420 : 0, y: base * 900 + index * 115 },
      data: {
        label: (
          <div>
            <small>
              STAGE {stage.number} · {statusLabels[status]}
            </small>
            <strong>{topic.title}</strong>
          </div>
        ),
      },
      className: `journey-node node-${status}`,
      ariaLabel: `${topic.title}, ${statusLabels[status]}`,
      style: { width: 320 },
      focusable: true,
      draggable: false,
    };
  });
  const edges: Edge[] = visible.flatMap((t) =>
    t.prerequisites
      .filter((id) => visible.some((v) => v.id === id))
      .map((id) => ({
        id: `${id}-${t.id}`,
        source: id,
        target: t.id,
        type: 'smoothstep',
        style: {
          stroke: topicStatus(state, id) === 'completed' ? 'var(--success)' : 'var(--muted)',
          strokeWidth: 2,
        },
      })),
  );
  return (
    <div
      className="roadmap-graph"
      onKeyDownCapture={(event) => {
        const id = (event.target as HTMLElement).closest<HTMLElement>('.react-flow__node')?.dataset
          .id;
        if (id && (event.key === 'Enter' || event.key === ' ')) {
          event.preventDefault();
          event.stopPropagation();
          onSelect(id);
        }
      }}
    >
      <ReactFlow
        key={visible.map((t) => t.id).join(',')}
        nodes={nodes}
        edges={edges}
        fitView
        fitViewOptions={{ maxZoom: 0.7 }}
        minZoom={0.08}
        maxZoom={1.5}
        nodesConnectable={false}
        nodesDraggable={false}
        onNodeClick={(_, node) => onSelect(node.id)}
      >
        <Background gap={22} color="var(--border)" />
        <Controls showInteractive={false} />
        <MiniMap
          pannable
          zoomable
          nodeColor={(node) =>
            topicStatus(state, node.id) === 'completed' ? 'var(--success)' : 'var(--muted)'
          }
        />
      </ReactFlow>
      <span className="graph-legend">
        {visible.length} / {topics.length} topics
      </span>
    </div>
  );
}
