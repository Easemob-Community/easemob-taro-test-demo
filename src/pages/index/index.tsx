import { View, Text, Button } from '@tarojs/components'
import { useLoad } from '@tarojs/taro'
import './index.scss'

// @ts-ignore
import WebIM from 'easemob-websdk/miniProgram/Easemob-chat'

export default function Index () {
  useLoad(() => {
    console.log('Page loaded.')
  })

  const handleInit = () => {
    try {
      const conn = new WebIM.connection({
        appKey: "easemob-demo#support",
        url: "wss://im-api-wechat.easemob.com/websocket",
        apiUrl: "https://a1.easemob.com",
        isHttpDNS: false, // 在小程序上需设置为false
      })
      console.log('环信 SDK 初始化成功', WebIM.utils.getEnvInfo())
      // 可以将 conn 挂载到全局或 ref 中供后续使用
      conn.open({user:'hfp',pwd:'1'}).then(() => {
        console.log('登录成功')
      }).catch((err) => {
        console.error('登录失败', err)
      })
      // ;(globalThis as any).easemobConn = conn
    } catch (error) {
      console.error('环信 SDK 初始化失败', error)
    }
  }

  return (
    <View className='index'>
      <Text>Hello world!</Text>
      <Button onClick={handleInit} type='primary' style={{ marginTop: '20px' }}>
        初始化环信
      </Button>
    </View>
  )
}
