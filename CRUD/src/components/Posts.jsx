import React, { useEffect } from 'react'
import { getPosts } from '../api/postapi'
import { SearchBar } from './SearchBar'

export const Posts=()=>{
    const [data,setData]=React.useState([])
    const [searchQuery, setSearchQuery] = React.useState('')
    
    const getPostsData=async()=>{
        const cats = [];
        for (let i = 0; i < 7; i++) {
            const response = await getPosts();
            cats.push(response.data.data);
        }
        setData(cats);
    }

  useEffect(()=>{
    getPostsData()
  },[])

  const filteredData = React.useMemo(() => {
    const trimmed = searchQuery.trim();
    if (!trimmed) {
      return data;
    }
    const lowerQuery = trimmed.toLowerCase();
    return data.filter((currElem) => {
      const breedName = String(currElem.name || '');
      return breedName.toLowerCase().includes(lowerQuery);
    });
  }, [data, searchQuery]);

  return(
    <section className='SectionPosts'>
        <SearchBar 
          value={searchQuery} 
          onChange={setSearchQuery} 
          onClear={() => setSearchQuery('')} 
        />
        {filteredData.length > 0 ? (
          <ul className="posts-list">
              {  
                  filteredData.map((currElem)=>{
                      const{id,image,description,temperament}=currElem
                      return(
                          <li key={id} className="post-card">
                              <img src={image} alt="cat" className="cat-image" />
                              <p className="cat-description">{description}</p>
                              <p className="cat-temperament">{temperament}</p>
                          </li>   
                      )
                  })
              }
          </ul>
        ) : (
          <div className="empty-state" id="search-empty-state">
            <p className="empty-state-message">No breeds found. Try a different search.</p>
          </div>
        )}
    </section>    
  )
}

