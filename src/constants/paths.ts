export enum Paths {
  MAIN = '/',
  RepoDetail = '/RepoDetail',
  NOT_FOUND = '/404'
}

type Pathnames = {
  [key in Paths]: string
}

export const PathsNames: Pathnames = {
  [Paths.RepoDetail]: 'common:pathnames.RepoDetail',
  [Paths.MAIN]: 'common:pathnames.main',
  [Paths.NOT_FOUND]: 'common:pathnames.notFound'
}
