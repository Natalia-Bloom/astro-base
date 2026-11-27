// ₊˚ ‿︵‿︵‿︵୨୧ · · ♡ · · ୨୧‿︵‿︵‿︵ ˚₊
// 	Unwrap Images
// ₊˚ ‿︵‿︵‿︵୨୧ · · ♡ · · ୨୧‿︵‿︵‿︵ ˚₊

/**
 * @type {import('satteri').HastPluginDefinition}
 */
export const unwrapImages = {
	name: 'unwrap-images',
	element: {
		filter: ['p'],
		visit(node, ctx) {
			const hasTargetNodes = node.children.every(
				(child) =>
					(child.type === 'element' && child.tagName === 'img') ||
					(child.type === 'text' && child.value.trim() === ''),
			);

			const images = node.children.filter(
				(child) => child.type === 'element' && child.tagName === 'img',
			);

			if (hasTargetNodes && images.length > 0) {
				ctx.replaceNode(node, images);
			}
		},
	},
};
