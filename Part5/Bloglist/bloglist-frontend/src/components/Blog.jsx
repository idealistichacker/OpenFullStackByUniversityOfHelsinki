import { useState } from 'react'
import CyberpunkButton from './CyberpunkButton'

const Blog = ({ blog, handleLikeButtonClick, errorMessage, user, handleRemoveButtonClick }) => {
  const [visible, setVisible] = useState(false)

  const hideWhenVisible = { display: visible ? 'none' : '' }
  const showWhenVisible = { display: visible ? '' : 'none' }

  const blogStyle = {
    paddingTop: 10,
    paddingLeft: 2,
    border: 'solid',
    borderWidth: 1,
    marginBottom: 5
  }

  const handleButtonClick = () => {
    setVisible(!visible)
  }

  const likeIncrement = () => {
    const updatedBlog = {
      ...blog,
      user: blog.user.id,
      likes: blog.likes + 1
    }
    handleLikeButtonClick(updatedBlog)
  }

  const pfofile = () => (
    <div>
      {blog.title} {blog.author} <button onClick={handleButtonClick}>view</button>
    </div>
  )

  const removeButton = () => {
    console.log(`%c [DEBUG] userid is ${user.id.toString()}`, 'background: #222; color: #bada55')
    if (blog.user.id.toString() === user.id.toString()) {
      return (
        <div>
          <CyberpunkButton text="remove" onClick={() => {
            if (window.confirm(`Remove blog ${blog.title} by ${blog.author}?`)) {
              handleRemoveButtonClick(blog.id)
            }
          }} />
        </div>
      )
    }
  }

  const details = () => (
    <>
      <div>
        {blog.title} {blog.author} <button onClick={handleButtonClick}>hide</button>
        <br />
        {blog.url}
        <br />
        likes {blog.likes} <button onClick={likeIncrement}>like</button>
        <br />
        {blog.user.name}
      </div>
      {removeButton()}
    </>

  )
  return (
    <div style={blogStyle}>
      <div>
        {/* {visible ? details() : pfofile()} */}
        <div style={hideWhenVisible} className='profiledBlog'>
          {pfofile()}
        </div>
        <div style={showWhenVisible} className="detailedBlog">
          {details()}
        </div>
      </div>
    </div>
  )}

export default Blog