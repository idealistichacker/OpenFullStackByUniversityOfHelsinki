import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Blog from './Blog'

describe('<Blog />', () => {
  let container
  // 1. 在这里定义 mockHandler
  const mockHandler = vi.fn()

  const blog = {
    title: 'React Testing is Fun',
    author: 'Genius Assistant',
    url: 'http://example.com',
    likes: 42,
    user: {
      id: '69774fd7ecb91c18defed040',
      name: 'Test Jerry'
    }
  }

  const user = {
    id: '69774fd7ecb91c18defed040',
    name: 'Test Jerry'
  }

  beforeEach(() => {
    // 2. 每次测试前重置 mock 计数器 (很重要！)
    mockHandler.mockClear()

    // 3. 在 beforeEach 里统一传递这个 mockHandler
    container = render(
      <Blog blog={blog} user={user} handleLikeButtonClick={mockHandler} />
    ).container
  })

  test('renders title and author, but does not display URL or likes by default', () => {
    // 1. 定位【默认显示】的区域
    const visibleDiv = container.querySelector('.profiledBlog')

    // 验证：该区域包含标题和作者
    expect(visibleDiv).toHaveTextContent('React Testing is Fun')
    expect(visibleDiv).toHaveTextContent('Genius Assistant')

    // 验证：该区域是可见的 (没有 display: none)
    expect(visibleDiv).not.toHaveStyle('display: none')

    // 2. 定位【默认隐藏】的区域
    const hiddenDiv = container.querySelector('.detailedBlog')

    // 验证：该区域确实包含了 URL 和 Likes 信息 (虽然看不见，但在 DOM 里)
    expect(hiddenDiv).toHaveTextContent('http://example.com')
    expect(hiddenDiv).toHaveTextContent('likes 42')

    // 验证（核心步骤）：虽然内容在 DOM 里，但它被 CSS 隐藏了
    expect(hiddenDiv).toHaveStyle('display: none')
  })

  test('checks that the blog\'s URL and number of likes are shown when the button controlling the shown details has been clicked', async () => {
    const userSession = userEvent.setup()
    const viewButton = screen.getByText('view')

    await userSession.click(viewButton)

    const hiddenDiv = container.querySelector('.detailedBlog')
    expect(hiddenDiv).not.toHaveStyle('display: none')
  })

  test('if the like button is clicked twice, the event handler the component received as props is called twice', async () => {
    const userSession = userEvent.setup()

    // 不需要重新 render 了！直接用 beforeEach 渲染好的

    // 1. 先点击 view 展开详情
    const viewButton = screen.getByText('view')
    await userSession.click(viewButton)

    // 2. 找到 like 按钮并点击两次
    const likeButton = screen.getByText('like')
    await userSession.click(likeButton)
    await userSession.click(likeButton)

    // 3. 验证 mockHandler 被调用了两次
    expect(mockHandler.mock.calls).toHaveLength(2)
  })
})