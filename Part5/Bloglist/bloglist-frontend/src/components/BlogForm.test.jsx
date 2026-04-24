import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import BlogForm from './BlogForm'
import { beforeEach } from 'vitest'
//虽然配置了 globals: true 后可以直接用，但为了代码的健壮性（以及避免 ESLint 报错），建议导入vi expect test。
import { test, expect, vi } from 'vitest' // 显式导入 vi, expect, test

describe('<BlogForm />', () => {
  const createBlog = vi.fn()
  beforeEach(() => {
    createBlog.mockClear()
    render(<BlogForm handleSubmit={createBlog} />)
  })

  test('calls the event handler it received as props with the right details when a new blog is created', async () => {
    const user = userEvent.setup()
    const titleInput = screen.getByPlaceholderText('write title here...')
    const authorInput = screen.getByPlaceholderText('write author here...')
    const urlInput = screen.getByPlaceholderText('write url here...')
    const createButton = screen.getByText('create')

    await user.type(titleInput, 'Testing is Fun')
    await user.type(authorInput, 'Genius Assistant')
    await user.type(urlInput, 'http://example.com')
    await user.click(createButton)

    expect(createBlog).toHaveBeenCalledTimes(1)
    expect(createBlog).toHaveBeenCalledWith({
      title: 'Testing is Fun',
      author: 'Genius Assistant',
      url: 'http://example.com'
    })
  })
})