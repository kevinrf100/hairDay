import { Button } from '@/components/button';
import { DatePicker } from '@/components/date-picker';
import { Input } from '@/components/input';
import { TrashIcon, UserRectangleIcon } from '@phosphor-icons/react';

function App() {
  return (
    <div className="flex flex-col gap-2 p-4">
      <Button variant="default">Agendar</Button>
      <Button variant="default" disabled>
        Agendar
      </Button>
      <Button variant="icon" color="transparent">
        <TrashIcon />
      </Button>
      <Input Icon={UserRectangleIcon} placeholder="Nome do cliente" />
      <DatePicker />
    </div>
  );
}

export default App;
