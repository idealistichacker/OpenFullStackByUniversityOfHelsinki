const { test, describe, expect, beforeEach } = require('@playwright/test')
const { createNote, loginWith } = require('./helper')

describe('Note app', () => {

  beforeEach(async ({ page, request }) => {
    await request.post('/api/testing/reset')
    await request.post('/api/users', {
      data: {
        name: 'Matti Luukkainen',
        username: 'mluukkai',
        password: 'salainen'
      }
    })

    await page.goto('/')
  })

  test('front page can be opened', async ({ page }) => {

    const locator = page.getByText('Notes')
    await expect(locator).toBeVisible()
    await expect(page.getByText('This note is not saved to server')).toBeVisible()
  })

  test('user can login with correct credentials', async ({ page }) => {

    await loginWith(page, 'mluukkai', 'salainen')
  
    await expect(page.getByText('mluukkai logged in')).toBeVisible()
  })

  test('login fails with wrong password', async ({ page }) => {
    await loginWith(page, 'mluukkai', 'wrong')

    await expect(page.getByText('wrong credentials')).toBeVisible()
    const errorDiv = page.locator('.error')
    await expect(errorDiv).toContainText('wrong credentials')
    await expect(errorDiv).toHaveCSS('border-style', 'solid')
    await expect(errorDiv).toHaveCSS('color', 'rgb(255, 0, 0)')
    await expect(page.getByText('Matti Luukkainen logged in')).not.toBeVisible()
  })

  describe('when logged in', () => {
    beforeEach(async ({ page }) => {
      await loginWith(page, 'mluukkai', 'salainen')
    })

    test('a new note can be created', async ({ page }) => {
      await createNote(page, 'a note created by playwright')
      await expect(page.getByText('a note created by playwright')).toBeVisible()
    })

    // 之前的报错测试代码
    // 你说得对，页面上确实有两条 note（一条是前端写死的 "This note is not saved to server"，另一条是你刚刚在 beforeEach 中创建的 "another note by playwright"）。
    // 最佳解决方案：缩小定位范围 (Scoping)
    // 在 Playwright 中，处理列表中特定项的最佳实践是不要依赖数组索引，而是通过文本找到那条特定的 note，然后在该 note 的范围内去点击按钮。
    // describe('and a note exists', () => {
    //   beforeEach(async ({ page }) => {
    //     await page.getByRole('button', { name: 'new note' }).click()
    //     await page.getByRole('textbox').fill('another note by playwright')
    //     await page.getByRole('button', { name: 'save' }).click()
    //   })
  
    //   test('importance can be changed', async ({ page }) => {
    //     const toggleButtons = await page.getByRole('button', { name: 'make not important' }).all()
    //     console.log(`%c [DEBUG] toB is ${toggleButtons[1]}`, 'background: #222; color: #bada55');
    //     await toggleButtons[1].click()
    //     await expect(page.getByText('make important')).toBeVisible()

    describe('and several notes exists', () => {
      beforeEach(async ({ page }) => {
        await createNote(page, 'first note')
        await createNote(page, 'second note')
        await createNote(page, 'third note')
      })
  
      // test('one of those can be made nonimportant', async ({ page }) => {
      //   // 假设你的 note 是放在 <li> 标签里的（Full Stack Open 课程的默认结构）
      //   // 找到包含特定文本的那一个 <li>
      //   const note = page.locator('li').filter({ hasText: 'first note' })
        
      //   // 在这条特定的 note 内部寻找按钮并点击
      //   await note.getByRole('button', { name: 'make not important' }).click()
        
      //   // 验证这条特定的 note 内部的按钮文本发生了变化
      //   await expect(note.getByText('make important')).toBeVisible()


        test('one of those can be made nonimportant', async ({ page }) => {
            await page.pause()
            const otherNoteText = page.getByText('second note')
            const otherNoteElement = otherNoteText.locator('..')

          await otherNoteElement
            .getByRole('button', { name: 'make not important' }).click()
          await expect(otherNoteElement.getByText('make important')).toBeVisible()
      })
    })
  })

})