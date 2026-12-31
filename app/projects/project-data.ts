export interface ProjectFeature {
  title: string
  description: string
}

export interface TechItem {
  name: string
  category: 'core' | 'infrastructure' | 'ai' | 'testing'
}

export interface Project {
  slug: string
  title: string
  description: string
  overview: string
  features: ProjectFeature[]
  techStack: TechItem[]
  githubUrl: string
  liveUrl?: string
}

export const projects: Project[] = [
  {
    slug: 'smollama',
    title: 'Smollama',
    description:
      'Distributed LLM coordination for resource-constrained devices',
    overview:
      'Smollama is a distributed AI agent system designed for resource-constrained devices like Raspberry Pi. It enables nodes to sense their environment through GPIO sensors and system metrics, remember observations with semantic search, think using local LLMs via Ollama, communicate with other nodes over MQTT, and sync data using conflict-free replicated data types (CRDTs) for seamless offline-first operation.',
    features: [
      {
        title: 'Sense',
        description:
          'Read GPIO sensors, system metrics, and environmental data from connected hardware.',
      },
      {
        title: 'Remember',
        description:
          'Store observations and memories in SQLite with vector embeddings for semantic search.',
      },
      {
        title: 'Think',
        description:
          'Process events using local LLMs via Ollama with a tool-based reasoning loop.',
      },
      {
        title: 'Communicate',
        description:
          'Share state with other nodes via MQTT for distributed coordination.',
      },
      {
        title: 'Sync',
        description:
          'Operate offline and merge data deterministically using append-only CRDT logs with Lamport timestamps.',
      },
      {
        title: 'Dashboard',
        description:
          'FastAPI web interface with HTMX for live monitoring and interaction.',
      },
    ],
    techStack: [
      { name: 'Python', category: 'core' },
      { name: 'FastAPI', category: 'core' },
      { name: 'SQLite', category: 'core' },
      { name: 'Ollama', category: 'ai' },
      { name: 'Vector Embeddings', category: 'ai' },
      { name: 'MQTT', category: 'infrastructure' },
      { name: 'CRDTs', category: 'infrastructure' },
      { name: 'Raspberry Pi', category: 'infrastructure' },
      { name: 'pytest', category: 'testing' },
    ],
    githubUrl: 'https://github.com/JamesMcDougallJr/smollama',
  },
  {
    slug: 'historical-map',
    title: 'Historical Map',
    description:
      'Interactive map of historical events you can explore by place, by year, and side by side',
    overview:
      'Historical Map is a web map of historical events. Visitors pan and zoom to find events where they happened, move along a timeline, and compare two dates side by side on synced maps. Every decade, century, and millennium the map covers gets its own page, and readers can search, find events near where they are standing, or subscribe to on-this-day anniversaries in their own calendar. Behind it, a queue-based ingestion service is being built to bring in events from outside sources automatically.',
    features: [
      {
        title: 'Map and Timeline',
        description:
          'Pan and zoom to events pinned where they happened, and move along a timeline to see what fell in each period.',
      },
      {
        title: 'Compare Two Dates',
        description:
          'Two synced maps on one screen, with a list of what changed between the years you pick.',
      },
      {
        title: 'Year, Decade, and Century Pages',
        description:
          'A page for each period the map covers, with its events on a timeline and a map.',
      },
      {
        title: 'Search and Events Near Me',
        description:
          'Search events, places, and years, or find history nearest to where you are. Your location is never stored.',
      },
      {
        title: 'Calendar Feeds and Classroom Lessons',
        description:
          'Subscribe to on-this-day anniversaries in your own calendar, or build a lesson with a student link and a printable worksheet.',
      },
      {
        title: 'Map Inside Claude',
        description:
          'An MCP app that shows the interactive map inline in a Claude conversation.',
      },
    ],
    techStack: [
      { name: 'TypeScript', category: 'core' },
      { name: 'Next.js', category: 'core' },
      { name: 'OpenLayers', category: 'core' },
      { name: 'PostgreSQL + PostGIS', category: 'infrastructure' },
      { name: 'Martin vector tiles', category: 'infrastructure' },
      { name: 'NestJS + BullMQ', category: 'infrastructure' },
      { name: 'Vercel', category: 'infrastructure' },
      { name: 'Model Context Protocol', category: 'ai' },
      { name: 'Playwright', category: 'testing' },
    ],
    githubUrl: 'https://github.com/JamesMcDougallJr/historical-map',
    liveUrl: 'https://historical-map-omega.vercel.app/map',
  },
  {
    slug: 'webcam-object-detection',
    title: 'Webcam Object Detection',
    description:
      'Real-time object detection running client-side on your webcam feed',
    overview:
      'Webcam Object Detection is a browser-based demo that runs real-time object detection on a live webcam feed using MediaPipe Tasks Vision and an EfficientDet Lite0 model. All inference happens client-side, with GPU acceleration used when available, and detected objects are drawn as bounding box overlays directly on the video.',
    features: [
      {
        title: 'Live Webcam Feed',
        description:
          'Captures video directly from the browser and streams it through the detector.',
      },
      {
        title: 'Real-Time Detection',
        description:
          'Runs the EfficientDet Lite0 model on each frame to detect and classify objects.',
      },
      {
        title: 'Bounding Box Overlays',
        description:
          'Draws labeled bounding boxes over detected objects directly on the video element.',
      },
      {
        title: 'GPU Acceleration',
        description:
          'Uses GPU delegation when available for faster, smoother inference.',
      },
    ],
    techStack: [
      { name: 'TypeScript', category: 'core' },
      { name: 'React', category: 'core' },
      { name: 'Next.js', category: 'core' },
      { name: 'MediaPipe Tasks Vision', category: 'ai' },
      { name: 'EfficientDet Lite0', category: 'ai' },
    ],
    githubUrl: 'https://github.com/JamesMcDougallJr/portfolio-starter-kit',
  },
]

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}
