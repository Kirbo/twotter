import { Progress } from 'antd'
import React from 'react'
import { connect, ConnectedComponent } from 'react-redux'
import { RootState } from 'twotter'
import { SocketConnectionStatuses, SocketState } from '../../../../redux/socket'
import { NowPlayingState } from '../../../../redux/spotify'
import { updateInterval } from '../../../../redux/spotify/actions'
import store from '../../../../redux/storeOverlay'
import { lengthFormat } from '../../../lib/utils'
import { Text, Wrapper } from './Styled'

interface IProps {
  classname: string
  params: any
  nowPlaying: any
  spotify: any
  socket: SocketState
}

interface NowPlayingWrapperProps {
  classname: string
  nowPlaying: any
  spotify: any
  socket: any
  router: any
}

interface NowPlayingWrapperState {
  isLonger: boolean
  scrolling: boolean
  params: {
    router: {
      location: {
        query: object
      }
    }
    tokenId: string
  }
  nowPlaying: {
    artist: string
    album: string
    song: string
  }
  classname: string
  [key: string]: any
}

const refWrapper: any = React.createRef()
const refText: any = React.createRef()

export const NowPlaying: React.FunctionComponent<IProps> = ({
  classname,
  params,
  nowPlaying,
  spotify,
  socket,
}) => {
  if (nowPlaying) {
    let display = ''
    const tracking = `(${lengthFormat(nowPlaying.progressMs)} / ${lengthFormat(
      nowPlaying.durationMs
    )})`

    let hideEffect = 'slideDown'

    if (params.hideEffect) {
      hideEffect = params.hideEffect
    }

    const progress =
      params.progress && JSON.parse(params.progress) ? (
        <Progress
          percent={(nowPlaying.progressMs / nowPlaying.durationMs) * 100}
          status={
            nowPlaying.isPlaying &&
            socket.status === SocketConnectionStatuses.CONNECTED
              ? 'active'
              : 'exception'
          }
          showInfo={false}
        />
      ) : null

    if (
      params.interval &&
      JSON.parse(params.interval) &&
      JSON.parse(params.interval) !== spotify.interval
    ) {
      store.dispatch(updateInterval(JSON.parse(params.interval)))
    }

    display =
      params.name && JSON.parse(params.name)
        ? `${nowPlaying.artist} - ${nowPlaying.song}`
        : display
    display =
      params.tracking && JSON.parse(params.tracking)
        ? `${display} ${tracking}`
        : display

    return (
      <Wrapper
        className='now-playing'
        isConnected={socket.status === SocketConnectionStatuses.CONNECTED}
        isPlaying={nowPlaying.isPlaying}
        ref={refWrapper}
        hideEffect={hideEffect}
      >
        {display && (
          <Text className={`info ${classname}`}>
            <span ref={refText}>{display}</span>
          </Text>
        )}
        {progress}
      </Wrapper>
    )
  }

  return null
}

class NowPlayingWrapper extends React.Component<
  NowPlayingWrapperProps,
  NowPlayingWrapperState
> {
  longerInterval: number
  scrollingInterval: number
  state: Readonly<NowPlayingWrapperState>

  constructor(props: NowPlayingWrapperProps) {
    super(props)
    this.state = {
      isLonger: false,
      scrolling: false,
      params: props.router.location.query,
      nowPlaying: props.spotify.nowPlaying.find(
        (t: NowPlayingState) =>
          t.tokenId === props.router.location.query.tokenId
      ),
      classname: '',
    }

    this.longerInterval = 0
    this.scrollingInterval = 0

    this.startLengthInterval()
    this.startScrollingInterval()
  }

  componentWillReceiveProps(props: NowPlayingWrapperProps) {
    const newNowPlaying = props.spotify.nowPlaying.find(
      (t: NowPlayingState) => t.tokenId === this.state.params.tokenId
    )
    const newTrack =
      newNowPlaying && newNowPlaying.artist
        ? `${newNowPlaying.artist} - ${newNowPlaying.album} - ${newNowPlaying.song}`
        : ''
    const oldNowPlaying = this.state.nowPlaying
    const oldTrack =
      oldNowPlaying && oldNowPlaying.artist
        ? `${oldNowPlaying.artist} - ${oldNowPlaying.album} - ${oldNowPlaying.song}`
        : ''

    this.setState({ nowPlaying: newNowPlaying })

    if (newTrack !== oldTrack) {
      this.setState({ scrolling: false })
      this.startLengthInterval()
      this.startScrollingInterval()
    }
  }

  startLengthInterval() {
    clearInterval(this.longerInterval)
    this.longerInterval = window.setInterval(() => {
      if (refText.current && refWrapper.current) {
        const isLonger =
          refText.current.offsetWidth + 20 > refWrapper.current.offsetWidth
        this.setState({ isLonger })
      }
    }, 1000)
  }

  startScrollingInterval() {
    this.setState(() => ({ classname: 'newTrack' }))
    clearInterval(this.scrollingInterval)
    this.scrollingInterval = window.setInterval(() => {
      const scrolling = this.state.isLonger && !this.state.scrolling

      this.setState(() => ({
        classname: scrolling ? 'scrolling' : '',
        scrolling,
      }))
    }, 5000)
  }

  render() {
    return (
      <NowPlaying
        classname={this.state.classname}
        nowPlaying={this.state.nowPlaying}
        params={this.state.params}
        spotify={this.props.spotify}
        socket={this.props.socket}
      />
    )
  }
}

const smart = connect(
  ({ router, spotify, socket }: RootState) => ({ router, spotify, socket }),
  dispatch => ({})
)

export default smart(NowPlayingWrapper) as ConnectedComponent<any, any>
