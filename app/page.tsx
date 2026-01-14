import { Group, Button, SegmentedControl, Center } from '@mantine/core';
import { Camera, Download, ArrowRight, Eye, Code, ExternalLink } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 font-sans p-4 dark:bg-black">
      <Group justify="center">
        <Button variant="default">Default</Button>

        <Button leftSection={<Camera size={14} />} variant="outline" size="xs">
          Gallery
        </Button>

        <Button rightSection={<Download size={14} />}>Download</Button>

        <Button
          variant="light"
          leftSection={<Camera size={14} />}
          rightSection={<ArrowRight size={14} />}
        >
          Visit gallery
        </Button>
      </Group>

      <div className="h-16"></div>

      <Group justify="center">
        <SegmentedControl
          size="md"
          data={[
            {
              value: 'hello',
              label: (
                <Eye size={16} />
              ),
            },
            {
              value: 'world',
              label: (
                <Code size={16} />
              ),
            },
            {
              value: 'external',
              label: (
                <ExternalLink size={16} />
              ),
            },
          ]}
        />
      </Group>

      <div className="h-16"></div>

      <Group justify="center">
        <SegmentedControl
          data={[
            {
              value: 'day',
              label: 'Day',
            },
            {
              value: 'oneWeek',
              label: '1 W',
            },
            {
              value: 'twoWeeks',
              label: '2 W',
            },
            {
              value: 'fourWeeks',
              label: '4 W',
            },
            {
              value: 'oneMonth',
              label: 'Month',
            },
          ]}
        />
      </Group>
    </div>
  );
}
