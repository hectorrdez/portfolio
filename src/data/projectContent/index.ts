import { PRIVATE_CONTENT } from './private';
import { PUBLIC_CONTENT } from './public';
import type { ProjectPageContent } from './types';

export const PROJECT_CONTENT: Record<string, ProjectPageContent> = {
  ...PUBLIC_CONTENT,
  ...PRIVATE_CONTENT,
};
