import styled, { css } from 'styled-components'

export const Overscan = styled.div`
  align-items: center;
  background: rgba(100, 100, 100, 0.15);
  display: flex;
  height: calc(60px + 2 * 60px);
  justify-content: center;
  margin: 0;
  overflow: hidden;
  padding: 60px;
  position: relative;
  width: 100%;
`

export const Screen = styled.div`
  align-items: center;
  background: rgba(100, 100, 100, 0.5);
  display: flex;
  height: 100%;
  justify-content: center;
  margin: 0;
  padding: 0;
  position: relative;
  width: 100%;
`

export const HelperText = styled.div`
  position: absolute;
  ${({ position }: { position: string }) =>
    css`
      ${position !== 'middle' && `${position}: 0;`}
      ${position === 'left' && 'transform: rotate(270deg);'}
      ${position === 'right' && 'transform: rotate(90deg);'}
    `}
`
