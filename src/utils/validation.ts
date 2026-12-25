import type { TranslationKey } from '../i18n/translations';
import type { CommunitySubmission, StoryCategory } from '../types/domain';
import { err, ok, type Result } from '../types/result';

export interface SubmissionDraft {
  readonly authorName: string;
  readonly relation: string;
  readonly category: StoryCategory;
  readonly title: string;
  readonly quechuaWord: string;
  readonly body: string;
}

export type ValidationErrors = Partial<Record<keyof SubmissionDraft, TranslationKey>>;

/**
 * Valida il form usando il pattern `Result<CommunitySubmission, ValidationErrors>`.
 * In caso di errore restituisce chiavi di traduzione tipizzate (`TranslationKey`),
 * così i messaggi si aggiornano automaticamente se l'utente cambia lingua ES/IT!
 */
export function validateSubmission(
  draft: SubmissionDraft
): Result<CommunitySubmission, ValidationErrors> {
  const authorName = draft.authorName.trim();
  const relation = draft.relation.trim();
  const title = draft.title.trim();
  const quechuaWord = draft.quechuaWord.trim();
  const body = draft.body.trim();

  const errors: ValidationErrors = {};

  if (authorName.length < 2) {
    errors.authorName = 'errAuthorShort';
  }
  if (relation.length < 3) {
    errors.relation = 'errRelationShort';
  }
  if (title.length < 5) {
    errors.title = 'errTitleShort';
  }
  if (body.length < 20) {
    errors.body = 'errBodyShort';
  }

  if (Object.keys(errors).length > 0) {
    return err(errors);
  }

  const submission: CommunitySubmission = {
    id: `local-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    authorName,
    relation,
    category: draft.category,
    title,
    ...(quechuaWord.length > 0 ? { quechuaWord } : {}),
    body,
    createdAtIso: new Date().toISOString(),
  };

  return ok(submission);
}

/** Esporta i ricordi salvati localmente in un file `.json` scaricabile. */
export function downloadSubmissionsJson(submissions: readonly CommunitySubmission[]): void {
  const payload = JSON.stringify(submissions, null, 2);
  const blob = new Blob([payload], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = `ccecca-viva-recuerdos-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
