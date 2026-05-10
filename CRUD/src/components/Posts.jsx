import React, { useEffect } from 'react'
import { getPosts } from '../api/postapi'

export const Posts=()=>{
    const [data,setData]=React.useState([])
    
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
  return(
    <section className='SectionPosts'>
        <ul className="posts-list">
            {  
                data.map((currElem)=>{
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
    </section>    
  )
}

