import { Group, Button, SegmentedControl, Center } from '@mantine/core';
import { Camera, Download, ArrowRight, Eye, Code, ExternalLink } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 font-sans dark:bg-black">
      <Group justify="center">
        <Button variant="default">Default</Button>
        <Button leftSection={<Camera size={14} />} variant="default">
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

      <Group justify="center">
        <SegmentedControl
          data={[
            {
              value: 'preview',
              label: (
                <Center style={{ gap: 10 }}>
                  <Eye size={16} />
                  <span>Preview</span>
                </Center>
              ),
            },
            {
              value: 'code',
              label: (
                <Center style={{ gap: 10 }}>
                  <Code size={16} />
                  <span>Code</span>
                </Center>
              ),
            },
            {
              value: 'export',
              label: (
                <Center style={{ gap: 10 }}>
                  <ExternalLink size={16} />
                  <span>Export</span>
                </Center>
              ),
            },
          ]}
        />
      </Group>
    </div>
  );
}
