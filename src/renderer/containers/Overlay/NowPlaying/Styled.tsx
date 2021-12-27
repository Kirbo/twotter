import styled, { css } from 'styled-components'

interface WrapperProps {
  isConnected: boolean
  isPlaying: boolean
  hideEffect: string
  delay: number
}

export const Wrapper = styled.div`
  background: rgba(0, 0, 0, 0.5);
  color: #fff;
  margin: 0;
  padding: 6px 10px;
  width: 100% !important;
  line-height: 1;
  opacity: 1;
  transform: translateY(0);
  transition: all 0.5s ease;
  height: 60px;

  & .ant-progress-bg {
    transition: background-color: 0.5s ease;
  }

  ${({ isConnected, isPlaying, hideEffect, delay }: WrapperProps) =>
    (!isPlaying || !isConnected) &&
    hideEffect === 'slideDown' &&
    css`
      transition-delay: ${delay}s;
      transform: translateY(100%);
    `}

    ${({ isConnected, isPlaying, hideEffect, delay }: WrapperProps) =>
      (!isPlaying || !isConnected) &&
      hideEffect === 'slideUp' &&
      css`
        transition-delay: ${delay}s;
        transform: translateY(-100%);
      `}

    ${({ isConnected, isPlaying, hideEffect, delay }: WrapperProps) =>
      (!isPlaying || !isConnected) &&
      hideEffect === 'slideLeft' &&
      css`
        transition-delay: ${delay}s;
        transform: translateX(-100%);
      `}

    ${({ isConnected, isPlaying, hideEffect, delay }: WrapperProps) =>
      (!isPlaying || !isConnected) &&
      hideEffect === 'slideRight' &&
      css`
        transition-delay: ${delay}s;
        transform: translateX(100%);
      `}

    ${({ isConnected, isPlaying, hideEffect, delay }: WrapperProps) =>
      (!isPlaying || !isConnected) &&
      hideEffect === 'fadeOut' &&
      css`
        transition-delay: ${delay}s;
        opacity: 0;
      `}

  & * {
    line-height: 1;
  }
`

export const Text = styled.div`
  height: 14px;
  overflow: hidden;
  position: relative;

  &.info {
    height: 20px;
  }

  & span {
    position: absolute;
    white-space: nowrap;
    transition: all 4s ease;
    transform: translateX(0);
  }

  &.scrolling span {
    transform: translateX(calc(100vw - 100% - 20px));
  }
  &.newTrack span {
    transition: transform 0s !important;
    transform: translateX(0);
  }
`
