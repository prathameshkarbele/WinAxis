import { useState, useEffect } from 'react'

import Link from 'next/link'
import MobileMenu from '../MobileMenu'
import Search from '../Search'
import OffCanvas from '../OffCanvas'
import ThemeSwitch from '@/components/elements/ThemeSwitch'
import Menu from '../Menu'

interface HeaderProps {
	scroll: boolean;
	isMobileMenu: boolean;
	handleMobileMenu: () => void;
	isSearch: boolean;
	handleSearch: () => void;
	isOffCanvas: boolean;
	handleOffCanvas: () => void;
}

export default function Header1({ scroll, isMobileMenu, handleMobileMenu, isSearch, handleSearch, isOffCanvas, handleOffCanvas }: HeaderProps) {
	const [theme, setTheme] = useState<string>('light')

useEffect(() => {
	const currentTheme = document.documentElement.getAttribute('data-bs-theme') || 'light'
	setTheme(currentTheme)

	const observer = new MutationObserver(() => {
		const updatedTheme = document.documentElement.getAttribute('data-bs-theme') || 'light'
		setTheme(updatedTheme)
	})

	observer.observe(document.documentElement, {
		attributes: true,
		attributeFilter: ['data-bs-theme'],
	})

	return () => observer.disconnect()
}, [])

	return (
		<>
			<header>
				<nav className={`navbar navbar-expand-lg navbar-light w-100 z-999 ${scroll ? 'navbar-stick' : ''}`} style={{ position: `${scroll? "fixed" : "relative"}`, top: `${scroll? "0" : "auto"}` }}>
					<div className="container ">
						<Link className="navbar-brand Logowinaxis  d-flex main-logo align-items-center" href="/">
						<img
	className="logo"
	src={theme === 'dark' ? '/assets/imgs/service-2/logo2.png' : '/assets/imgs/WinAxis/logo.png'}
	alt="winaxis"
/>

							{/* <span>winaxisD</span> */}
						</Link>
						<Menu/>
						<div className="d-flex align-items-center pe-5 pe-lg-0 me-5 me-lg-0">
							<div onClick={handleSearch} className='cursor-pointer'>
								<svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none">
									<path className="stroke-dark" d="M19.25 19.25L15.5 15.5M4.75 11C4.75 7.54822 7.54822 4.75 11 4.75C14.4518 4.75 17.25 7.54822 17.25 11C17.25 14.4518 14.4518 17.25 11 17.25C7.54822 17.25 4.75 14.4518 4.75 11Z" stroke="black" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
								</svg>
							</div>
							<ThemeSwitch />
							<Link href="#" className="a btn  d-none d-md-block">
								Join For Free Trial
							</Link>
							<div className="burger-icon burger-icon-white border rounded-3" onClick={handleMobileMenu}>
								<span className="burger-icon-top" />
								<span className="burger-icon-mid" />
								<span className="burger-icon-bottom" />
							</div>
						</div>
					</div>
				</nav>
				<OffCanvas handleOffCanvas={handleOffCanvas} isOffCanvas={isOffCanvas} />
				<Search isSearch={isSearch} handleSearch={handleSearch} />
				<MobileMenu handleMobileMenu={handleMobileMenu} isMobileMenu={isMobileMenu} />
			</header>

		</>
	)
}
