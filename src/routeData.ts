import { defineRouteMiddleware } from '@astrojs/starlight/route-data';
import { getSubject, availableLessons, subjectUrl } from './config/subjects.ts';

export const onRequest = defineRouteMiddleware((context) => {
  const route = context.locals.starlightRoute;
  const path = context.url.pathname.replace(/\/$/, '');
  const id = path.match(/^\/subjects\/([^/]+)/)?.[1];
  const subject = id && getSubject(id);
  if (!subject) return;
  const group = route.sidebar.find(
    (item) => item.type === 'group' && item.label === subject.title,
  );
  route.sidebar = [
    ...route.sidebar.filter(
      (item) => item.type === 'link' && item.label === 'All subjects',
    ),
    ...(group?.type === 'group' ? group.entries : []),
  ];
  const link = (href: string, label: string) => ({
    type: 'link' as const,
    href,
    label,
    isCurrent: false,
    badge: undefined,
    attrs: {},
  });
  const pages = [
    link(subjectUrl(subject.id), 'Subject overview'),
    ...availableLessons(subject).map((l) =>
      link(subjectUrl(subject.id) + l.path + '/', l.title),
    ),
  ];
  const i = pages.findIndex((p) => p.href.replace(/\/$/, '') === path);
  const chapter = subject.chapters.find(
    (c) => path === subjectUrl(subject.id) + c.id,
  );
  const title = i > 0 ? pages[i].label : chapter?.title;
  if (title) {
    route.entry = { ...route.entry, data: { ...route.entry.data, title } };
  }
  if (i >= 0) route.pagination = { prev: pages[i - 1], next: pages[i + 1] };
  else if (
    subject.notes?.some(
      (n) => (subjectUrl(subject.id) + n.path).replace(/\/$/, '') === path,
    )
  ) {
    route.pagination = { prev: undefined, next: undefined };
  }
});
