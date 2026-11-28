import nextCoreWebVitals from 'eslint-config-next/core-web-vitals'
import nextTypescript from 'eslint-config-next/typescript'

const eslintConfig = [
	...nextCoreWebVitals,
	...nextTypescript,
	{
		ignores: [
			'dist/**',
			'eslint.config.mjs',
			'next.config.js',
			'tailwind.config.js',
			'postcss.config.cjs',
			'.prettierrc.cjs',
		],
	},
	{
		rules: {
			'react/jsx-no-target-blank': ['error', { allowReferrer: false }],
			'@typescript-eslint/no-unused-vars': 'off',
			'@typescript-eslint/no-explicit-any': 'off',
		},
	},
]

export default eslintConfig
