type OrderedPost = {
  id: string;
  data: {
    priority?: number;
    published: Date | string;
  };
};

// Explicit curriculum priorities come before unnumbered posts.
// Within ordinary posts, retain chronological order with a stable tie-break.
export function compareStudyOrder(a: OrderedPost, b: OrderedPost): number {
  const ap = a.data.priority;
  const bp = b.data.priority;
  if (ap !== undefined && bp !== undefined && ap !== bp) return ap - bp;
  if (ap !== undefined && bp === undefined) return -1;
  if (ap === undefined && bp !== undefined) return 1;
  const dateValue = (date: Date | string) =>
    date instanceof Date ? date.getTime() : Date.parse(date);
  return dateValue(b.data.published) - dateValue(a.data.published)
    || a.id.localeCompare(b.id);
}
