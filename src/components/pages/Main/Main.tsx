import MainLayout from 'components/layouts/MainLayout'
import styles from './styles.module.scss'
import { useQuery } from '@tanstack/react-query'
import { useLocation, useNavigate } from '@tanstack/react-router'  
import Input from 'components/ui/Input'
import { useState, useEffect } from 'react'
import Card from 'components/dummies/Card'
import Loader from 'components/ui/Loader'


const Main = () => {
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState<string>()
  const [hasSearched, setHasSearched] = useState(false);
  let { isPending: isCompanyLoading, error: companyError, data: companyData, refetch: refetchOrg } = useQuery({
  queryKey: ['company', searchQuery],
  queryFn: () =>
    fetch(`https://api.github.com/orgs/${searchQuery}/repos`).then((res) =>
      res.json(),
    ),
  enabled: false
  }) ;
  
  useEffect(() => { if (companyData) setHasSearched(false); }, [companyData]);
  const handleSearch = () => {
    setHasSearched(true);
    refetchOrg();
  };
  console.log(companyData)
  return (
    <MainLayout className={styles.page}>
      <div className={styles.pageContent}>
        <div className={styles.search}>
          <Input placeholder='Enter organization name' onChange={setSearchQuery}></Input>
          <button className={styles.searchButton} onClick={()=>handleSearch()}>🔍</button>
        </div>

        <div className={styles.repos}>
          { hasSearched && isCompanyLoading && <Loader />}
          { companyData && companyData.status == '404' && 
            <div>
              no company found
            </div>
          }
          {companyData && !companyData.status && companyData.map(r => (
            <Card
              key={r.id}
              updated={new Date(r.updated_at).toLocaleDateString()}
              image={r.owner.avatar_url}
              title={r.name}
              subtitle={r.owner.login}
              stars={r.stargazers_count}
              onClick={()=>{
                navigate({
                  to: `/RepoDetail`,
                  state: { 
                    name: r.name, 
                    description: r.description,
                    query: `https://api.github.com/repos/${searchQuery}/${r.name}`,
                    value: searchQuery
                  }
                })
              }}
            />
          ))}
        </div>
      </div>
    </MainLayout>
  )
}

export default Main
