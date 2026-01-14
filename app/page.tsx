import { Group, Button } from '@mantine/core';
import { Camera, Download, ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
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
    </div>
  );
}
