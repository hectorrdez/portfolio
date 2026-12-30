import type { ProjectData } from '../projects.data';

/** Contenido de la subpágina de un proyecto; se une a PROJECTS_DATA por slug. */
export type ProjectPageContent = Required<
  Pick<ProjectData, 'problema' | 'objetivo' | 'comoFunciona' | 'comoSeHizo' | 'conclusiones'>
> & {
  /** True: el usuario ha revisado y aprobado las conclusiones, así que se muestran en la subpágina. */
  conclusionesAprobadas: boolean;
};

type Block = { titulo: string; texto: string };
type Made = Block & { etiqueta: string };

const step = ([titulo, texto]: [string, string]): Block => ({ titulo, texto });

export function page(
  problema: string,
  objetivo: string,
  comoFunciona: [string, string][],
  comoSeHizo: [titulo: string, etiqueta: string, texto: string][],
  [aprendizajes, limitaciones, siguientes]: [string, string, string],
): ProjectPageContent {
  return {
    problema,
    objetivo,
    comoFunciona: comoFunciona.map(step),
    comoSeHizo: comoSeHizo.map(([titulo, etiqueta, texto]): Made => ({ titulo, etiqueta, texto })),
    conclusiones: [
      { titulo: 'Aprendizajes', texto: aprendizajes },
      { titulo: 'Limitaciones actuales', texto: limitaciones },
      { titulo: 'Próximos pasos', texto: siguientes },
    ],
    conclusionesAprobadas: true,
  };
}
