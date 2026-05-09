import { App as AntdApp, ConfigProvider,  Modal } from "antd";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from 'react'
import LeftPanel from "./components/LeftPanel";
import RightPanel from "./components/RightPanel";
import Screen from "./components/Screen";
import TopPopover from "./components/TopPopover";
import Tour from "./components/Tour";
import { ANTD_LANG_MAP } from "./i18n";

const App = () => {
	const inShareMode = !!window.__SHARE_KEY__;
	const { i18n } = useTranslation();
	const [open, setOpen] = useState(false);

	useEffect(() => {
		const hasRead = localStorage.getItem('wx_notice_read')
		if (!hasRead) {
		   setOpen(true)
		}
	}, [])

	const handleOk = () => {
		setOpen(false)
	}


	return (
		<ConfigProvider locale={ANTD_LANG_MAP[i18n.language as keyof typeof ANTD_LANG_MAP]}
			theme={{
				token: {
					colorPrimary: '#7c3aed'
				},
			}}
			>
			<div className="grid min-h-screen grid-cols-3 max-lg:grid-cols-1">
				{!inShareMode && <RightPanel />}

				<div
					className="flex items-center justify-center overflow-auto border-orange-400 border-r border-l border-dashed max-lg:border-none"
					id="center"
				>
					<div className="border">
						<TopPopover>
							<Screen />
						</TopPopover>
					</div>
				</div>
				{!inShareMode && (
					<AntdApp className="max-lg:hidden">
						<LeftPanel />
					</AntdApp>
				)}
			</div>
			<Tour />


			<Modal
				title="温馨提示"
				open={open}
				onOk={handleOk}
				cancelButtonProps={{ style: { display: 'none' } }}
				maskClosable={false}
				closable={false}
			>
				<p>
					个人免责声明：本网站为仿真演示项目，所有功能与界面仅用于学习交流与娱乐体验，不具备真实社交或支付功能。本项目与任何实际平台无关。请勿将本网站用于商业、金融或其他正式用途，由此产生的任何风险与责任由使用者自行承担。继续访问即视为您已阅读并同意本声明。
				</p>
				{/* <Checkbox
				onChange={(e) => setDontShow(e.target.checked)}
				>
				不再提示
				</Checkbox> */}
			</Modal>
		</ConfigProvider>
	);
};

export default App;
