# Manage Landing Page - Frontend Mentor Solution

This is a solution to the [Manage landing page challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/manage-landing-page-SLXqC6P5). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of Contents

- [Manage Landing Page - Frontend Mentor Solution](#manage-landing-page---frontend-mentor-solution)
  - [Table of Contents](#table-of-contents)
  - [Overview](#overview)
    - [The challenge](#the-challenge)
    - [Screenshot](#screenshot)
  - [My process](#my-process)
    - [Built with](#built-with)
    - [What I learned](#what-i-learned)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the site depending on their device's screen size.
- See hover states for all interactive elements on the page.
- See all testimonials in a horizontal slider.
- Receive an error message when the newsletter sign-up form is submitted if:
  - The `input` field is empty
  - The email address is not formatted correctly

### Screenshot

![](./design/desktop-design.jpg)

## My process

### Built with

- Semantic HTML5 markup
- CSS Grid
- Flexbox
- Mobile-first workflow
- [React](https://reactjs.org/) - JS Library
- [Tailwind CSS](https://tailwindcss.com/) - For styling
- [Vite](https://vitejs.dev/) - Frontend Tooling
- [Swiper.js](https://swiperjs.com/) - For the responsive testimonials slider

### What I learned

This project was a great opportunity to practice complex responsive layouts using Tailwind CSS.

**1. Responsive Background Patterns**
One of the main challenges was positioning the decorative background blobs so they overflow the screen correctly without causing horizontal scrolling. I learned to use negative positioning combined with `overflow-x-hidden` on the main container.

```jsx
<div className="absolute -top-16 -right-16 w-[400px] md:hidden">
  <img src={bgPattern} alt="background pattern" />
</div>
```
