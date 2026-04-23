// 스크롤 애니메이션
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar')
  if (window.scrollY > 50) {
    navbar.style.background = 'rgba(0, 0, 0, 0.95)'
  } else {
    navbar.style.background = '#000'
  }
})

// 카드 클릭 시 이동 알림 (콘솔 확인용)
document.querySelectorAll('.card-link').forEach((link) => {
  link.addEventListener('click', () => {
    console.log('전시관으로 이동합니다.')
  })
})
