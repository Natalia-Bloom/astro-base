// ₊˚ ‿︵‿︵‿︵୨୧ · · ♡ · · ୨୧‿︵‿︵‿︵ ˚₊
// 	Unwrap Images
// ₊˚ ‿︵‿︵‿︵୨୧ · · ♡ · · ୨୧‿︵‿︵‿︵ ˚₊

export const unwrapImages = {
	name: 'unwrap-images',
	element: {
		filter: ['p'],
		visit(node, ctx) {
			const hasTargetNodes = node.children.every(
				(child) =>
					child.tagName === 'img' ||
					(typeof child.value === 'string' && child.value.trim() === ''),
			);

			const images = node.children.filter((child) => child.tagName === 'img');

			if (hasTargetNodes && images.length > 0) {
				ctx.replaceNode(node, images);
			}
		},
	},
};
