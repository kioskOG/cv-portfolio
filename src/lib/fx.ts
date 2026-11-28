/** "Reduce effects" preference: disables backdrop blur, ambient light and pointer glow. */
const KEY = 'fx'

export const isFxOff = () => typeof document !== 'undefined' && document.documentElement.dataset.fx === 'off'

export function setFxOff(off: boolean) {
	if (off) document.documentElement.dataset.fx = 'off'
	else delete document.documentElement.dataset.fx
	try {
		localStorage.setItem(KEY, off ? 'off' : 'on')
	} catch {}
	window.dispatchEvent(new Event('fx-change'))
}

export function subscribeFx(cb: () => void) {
	window.addEventListener('fx-change', cb)
	return () => window.removeEventListener('fx-change', cb)
}
