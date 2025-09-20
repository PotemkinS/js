import MainLayout from 'components/layouts/MainLayout'
import styles from './styles.module.scss'
import { useLocation, useNavigate, useRouter } from '@tanstack/react-router'  
import { useQuery } from '@tanstack/react-query'
import Loader from 'components/ui/Loader'

const RepoDetail = () => {
  const info = useLocation().state;
  const navigate = useNavigate();
  const router = useRouter();

  const { isPending: isRepoLoading, error: repoError, data: repoData } = useQuery({
    queryKey: ['repo', info.query],
    queryFn: () =>
      fetch(info.query).then((res) => res.json())
  });

  const { isPending: isBranchLoading, error: branchError, data: branchData } = useQuery({
    queryKey: ['branch', info.query],
    queryFn: () =>
      fetch(`${info.query}/branches`).then((res) => res.json())
  });

  if (isRepoLoading || isBranchLoading) {
    return (
      <MainLayout className={styles.page}>
        <div className={styles.pageContent}>
          <div className={styles.row}>
            <button 
              className={styles.backArrow} 
              onClick={() => router.history.go(-1)}
            >
              &lt;
            </button>
            <div className={styles.repoName}>{info.name}</div>
          </div>
            <Loader className={styles.loader}/>
        </div>
      </MainLayout>
    )
  }
  return (
    <MainLayout className={styles.page}>
      {repoData && branchData &&
        <div className={styles.pageContent}>
          <div className={styles.row}>
            <button 
              className={styles.backArrow} 
              onClick={() => router.history.go(-1)}
            >
              &lt;
            </button>
            <div className={styles.repoName}>{repoData.name}</div>
          </div>
          <div className={styles.title}>Description</div>
          <hr/>
          <div className={styles.separation}>{repoData.description}</div>
          <div className={styles.title}>Branches list</div>
          <hr/>
          <div>
            {branchData.map((b: any) => (
              <div className={styles.separation}>{b.name}</div>
            ))}
          </div>
        </div>
      }
    </MainLayout>
  )
}

export default RepoDetail
