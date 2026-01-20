// ========================================
// EcoTech - JavaScript Principal
// ========================================

document.addEventListener("DOMContentLoaded", () => {
  // ========================================
  // Menu Mobile - Abrir/Fechar
  // ========================================
  const menuBtn = document.getElementById("menuBtn")
  const closeMenu = document.getElementById("closeMenu")
  const mobileMenu = document.getElementById("mobileMenu")
  const mobileLinks = mobileMenu.querySelectorAll("a")

  // Abrir menu
  menuBtn.addEventListener("click", () => {
    mobileMenu.classList.add("active")
  })

  // Fechar menu com botão X
  closeMenu.addEventListener("click", () => {
    mobileMenu.classList.remove("active")
  })

  // Fechar menu ao clicar em um link
  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("active")
    })
  })

  // ========================================
  // Formulários - Submit
  // ========================================

  // Formulário de Contato
  const contactForm = document.getElementById("contactForm")
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault()

      // Aqui você pode adicionar lógica para enviar os dados para um servidor
      // Por enquanto, apenas mostra uma mensagem de sucesso
      alert("Mensagem enviada com sucesso! Entraremos em contato em breve.")

      // Limpa o formulário
      e.target.reset()
    })
  }

  // Formulário de Newsletter
  const newsletterForm = document.getElementById("newsletterForm")
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault()

      // Aqui você pode adicionar lógica para enviar o email para um servidor
      alert("Inscrição realizada com sucesso!")

      // Limpa o formulário
      e.target.reset()
    })
  }

  // ========================================
  // Smooth Scroll - Navegação Suave
  // ========================================
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault()

      const targetId = this.getAttribute("href")
      const target = document.querySelector(targetId)

      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      }
    })
  })

  // ========================================
  // Animação de Fade-in ao Scroll
  // ========================================
  const observerOptions = {
    threshold: 0.1, // Elemento precisa estar 10% visível
    rootMargin: "0px 0px -50px 0px", // Margem inferior de 50px
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // Adiciona a classe de animação quando o elemento entra na viewport
        entry.target.classList.add("fade-in")
      }
    })
  }, observerOptions)

  // Observa todos os cards e seções
  document.querySelectorAll(".card-hover, section > div").forEach((el) => {
    observer.observe(el)
  })

  // ========================================
  // Header - Esconder/Mostrar no Scroll (Opcional)
  // ========================================
  let lastScrollTop = 0
  const header = document.querySelector("header")

  window.addEventListener("scroll", () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop

    // Adiciona sombra ao header quando rola a página
    if (scrollTop > 100) {
      header.classList.add("shadow-md")
    } else {
      header.classList.remove("shadow-md")
    }

    lastScrollTop = scrollTop
  })

  // ========================================
  // Contador Animado (Estatísticas)
  // ========================================
  function animateCounter(element, target, duration = 2000) {
    let start = 0
    const increment = target / (duration / 16)

    const timer = setInterval(() => {
      start += increment
      if (start >= target) {
        element.textContent = target + "+"
        clearInterval(timer)
      } else {
        element.textContent = Math.floor(start) + "+"
      }
    }, 16)
  }

  // Observador para ativar os contadores quando visíveis
  const statsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const counters = entry.target.querySelectorAll("[data-counter]")
          counters.forEach((counter) => {
            const target = Number.parseInt(counter.getAttribute("data-counter"))
            animateCounter(counter, target)
          })
          statsObserver.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.5 },
  )

  const statsSection = document.querySelector("#stats")
  if (statsSection) {
    statsObserver.observe(statsSection)
  }
})

// ========================================
// Funções Utilitárias
// ========================================

// Função para formatar telefone
function formatPhone(input) {
  let value = input.value.replace(/\D/g, "")
  if (value.length <= 10) {
    value = value.replace(/(\d{2})(\d{4})(\d{4})/, "($1) $2-$3")
  } else {
    value = value.replace(/(\d{2})(\d{5})(\d{4})/, "($1) $2-$3")
  }
  input.value = value
}

// Função para validar email
function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return regex.test(email)
}

// Função para validar formulário
function validateForm(form) {
  const requiredFields = form.querySelectorAll("[required]")
  let isValid = true

  requiredFields.forEach((field) => {
    if (!field.value.trim()) {
      field.classList.add("border-red-500")
      isValid = false
    } else {
      field.classList.remove("border-red-500")
    }

    if (field.type === "email" && !validateEmail(field.value)) {
      field.classList.add("border-red-500")
      isValid = false
    }
  })

  return isValid
}
