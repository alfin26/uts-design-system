"use client"
import styled, { css } from "styled-components"
import Button from "./button"

const variants = {
  default: css`
    background: #ffffff;
    border: 1px solid #eee;
    padding: 16px;
    border-radius: 16px; /* Dibuat lebih bulat */
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05); /* Shadow lebih halus */
  `,
  withArticle: css`
    background: #ffffff;
    border: 1px solid #eee;
    padding: 20px;
    border-radius: 16px; /* Dibuat lebih bulat */
    display: flex;
    flex-direction: column;
    gap: 12px;
  `,
  article: css`
    background: linear-gradient(
      135deg,
      #ffffff,
      var(--brand-bg-light)
    ); /* BG Biru Muda */
    padding: 20px;
    border-radius: 16px; /* Dibuat lebih bulat */
    border-left: 5px solid var(--brand-primary); /* Border Biru Apple */
  `,
}

const StyledCard = styled.div`
  ${({ $variant }) => variants[$variant] || variants.default};
  max-width: 300px;
`

const ArticleTitle = styled.h4`
  color: #333;
  margin-bottom: 8px;
`

const ArticleText = styled.p`
  font-size: 14px;
  color: #666;
  line-height: 1.5;
`

export default function Card({ variant = "default", children, ...props }) {
  if (variant === "withArticle") {
    return (
      <StyledCard $variant={variant} {...props}>
        <ArticleTitle>React + Styled Components</ArticleTitle>
        <ArticleText>
          Styled Components memungkinkan kamu menulis CSS langsung di dalam file
          JavaScript.
        </ArticleText>
        <Button variant="gradient">Read More</Button>
      </StyledCard>
    )
  }

  if (variant === "article") {
    return (
      <StyledCard $variant={variant} {...props}>
        <ArticleTitle>Kenapa Styled Components?</ArticleTitle>
        <ArticleText>
          Karena styled-components membuat kode lebih modular, reusable, dan mudah
          di-maintain.
        </ArticleText>
      </StyledCard>
    )
  }

  // Default Card
  return (
    <StyledCard $variant={variant} {...props}>
      <ArticleTitle>Default Card</ArticleTitle>
      <ArticleText>
        Ini adalah contoh kartu sederhana tanpa konten artikel.
      </ArticleText>
    </StyledCard>
  )
}