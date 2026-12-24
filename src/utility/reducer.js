export const reducer = (state, { action }) => {
	const { type, value, section } = action
	switch (type) {
		case 'SETNEWS':
			// The section can also change while an article is open
			if (section !== state.section) return state
			return {
				...state,
				news: value,
				loaded: true
			}
		case 'SETSECTION':
			return {
				...state,
				section: value,
				loaded: false
			}
		case 'SETARTICLE':
			console.log(value)
			return {
				...state,
				article: value
			}
		default:
			return state;
	}
}

