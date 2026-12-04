import { describe, expect, it } from 'vitest';
import { Obligacion, interesesPagandoATiempo } from './credito.entidad';

const deuda = (datos: Partial<Obligacion>) => datos as Obligacion;

describe('interesesPagandoATiempo', () => {
  it('en cuotas suma la gracia y el interés de las cuotas', () => {
    const cuotas = [8.7, 8.7, 8.7, 8.7, 8.7, 8.71].map((cuota) => ({ cuota }) as Obligacion['cuotas'][number]);
    expect(interesesPagandoATiempo([deuda({ modalidad: 'CUOTAS', capital: 48, cuotas })])).toBe(4.21);
  });

  it('a fin de mes suma el interés por los días y junta varias deudas', () => {
    const finDeMes = deuda({ modalidad: 'FIN_DE_MES', capital: 4, interesCompensatorio: 0.06, cuotas: [] });
    expect(interesesPagandoATiempo([finDeMes, finDeMes])).toBe(0.12);
  });

  it('sin deudas (todo al contado) es cero', () => {
    expect(interesesPagandoATiempo([])).toBe(0);
  });
});
