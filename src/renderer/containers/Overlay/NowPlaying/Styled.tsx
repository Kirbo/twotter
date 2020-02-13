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
    transition-delay: 10s;
    top: 50px;
  `}

  & * {
    line-height: 1;
  }
`;
