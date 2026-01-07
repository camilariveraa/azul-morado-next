import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

interface Visit {
  id: string;
  created_at: string;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  utm_content: string | null;
  page_path: string | null;
}

interface VisitsTableProps {
  visits: Visit[];
}

export const VisitsTable = ({ visits }: VisitsTableProps) => {
  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Fecha</TableHead>
            <TableHead>Fuente</TableHead>
            <TableHead>Medio</TableHead>
            <TableHead>Cuenta</TableHead>
            <TableHead>Campaña</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {visits.length === 0 ? (
            <TableRow>
              <TableCell colSpan={5} className="text-center text-muted-foreground py-8">
                No hay visitas registradas aún
              </TableCell>
            </TableRow>
          ) : (
            visits.map((visit) => (
              <TableRow key={visit.id}>
                <TableCell className="whitespace-nowrap">
                  {format(new Date(visit.created_at), "dd MMM yyyy HH:mm", { locale: es })}
                </TableCell>
                <TableCell>{visit.utm_source || '-'}</TableCell>
                <TableCell>{visit.utm_medium || '-'}</TableCell>
                <TableCell>{visit.utm_content || '-'}</TableCell>
                <TableCell>{visit.utm_campaign || '-'}</TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
};
