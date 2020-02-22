import styled, { css } from 'styled-components';

export const Wrapper = styled.div`
  background: rgba(0, 0, 0, 0.5);
  color: #fff;
  margin: 0;
  padding: 6px 10px;
  width: 100vw !important;
  line-height: 1;
  position: absolute;
  top: 0;
  transition: top 0.5s ease;

  & .ant-progress-status-exception .ant-progress-bg {
    transition: background-color: 0.5s ease;
  }

  ${({ isPlaying }: { isPlaying: boolean }) => !isPlaying && css`
    transition-delay: 5s;
    top: 50px;
  `}

  & * {
    line-height: 1;
  }
`;

export const Text = styled.div`
  height: 14px;
  overflow: hidden;
  position: relative;

  & span {
    position: absolute;
    white-space: nowrap;
    transition: transform 4s ease;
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
