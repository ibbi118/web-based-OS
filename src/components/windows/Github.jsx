import React from 'react'
import MacWindow from './MacWindow'
import "./github.scss"
import githubdata from '../../assests/githun.json'

const Gitcard = ({ data = { id: 1, image: "", title: "", description: "", tags: [], repoLink: "", demoLink: "" } })=>{
   return <div className="card">
       <img src={data.image} alt="" />
       <h1>{data.title}</h1>
       <p className='description'> {data.description}</p>
       <div className="tags">
        {data.tags.map((tag)=>{
            return <p className='tag'>{tag}</p>
        })}
        <div className="urls">
            {<a href={data.repoLink}>Repo link</a>}
        {data.demoLink && <a href={data.demoLink}>Demo link</a>}
        </div>
       </div>
   </div>
}

const Github = ({windowName , setWindow}) => {
  return (
    <div>
      <MacWindow windowName = {windowName} setWindow = {setWindow}>
        <div className="cards">
          {githubdata.map((project)=>{
            return <Gitcard data = {project}/>
          })}
        </div>
      </MacWindow>
    </div>
  )
}

export default Github
