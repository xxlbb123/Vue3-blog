<template>
  <canvas ref="starCanvas" class="star-canvas"></canvas>
</template>

<script lang="ts" setup>
import { ref, onMounted, onUnmounted } from 'vue'

const starCanvas = ref<HTMLCanvasElement | null>(null)
let animationId: number
let stars: { x: number; y: number; size: number; speed: number }[] = []

const generateStars = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
  for (let i = 0; i < 200; i++) {
    const star = {
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 3.5,
      speed: Math.random() * 1,
    }
    stars.push(star)
  }
}

const drawStars = (ctx: CanvasRenderingContext2D) => {
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height)
  stars.forEach((star) => {
    ctx.beginPath()
    ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2)
    ctx.fillStyle = 'rgba(255, 255, 255)' // 白色并稍微透明以表现出发光效果
    ctx.fill()

    star.y += star.speed

    // 修改这里，让星星从画布顶部稍微向上一点的位置开始
    if (star.y - star.size > ctx.canvas.height) {
      star.y = -star.size
      star.size = Math.random() * 3.5
      star.speed = Math.random() * 1
    }
  })

  animationId = window.requestAnimationFrame(() => drawStars(ctx))
}

onMounted(() => {
  if (starCanvas.value) {
    const ctx = starCanvas.value.getContext('2d')
    if (ctx) {
      ctx.canvas.width = window.innerWidth
      ctx.canvas.height = window.innerHeight
      generateStars(ctx, ctx.canvas.width, ctx.canvas.height)
      drawStars(ctx)
    }
  }
})

onUnmounted(() => {
  if (animationId) {
    window.cancelAnimationFrame(animationId)
  }
})
</script>

<style scoped>
.star-canvas {
  position: absolute;
  top: 0;
  left: 0;
}
</style>
