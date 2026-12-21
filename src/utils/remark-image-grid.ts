import type { Image, ImageReference, Root } from "mdast";

// Run after remark-unwrap-images so images in separate paragraphs are siblings.
export function remarkImageGrid() {
	return (tree: Root) => {
		const children: Root["children"] = [];
		let images: (Image | ImageReference)[] = [];

		function flushImages() {
			if (images.length > 1) {
				children.push({
					type: "paragraph",
					data: { hName: "div", hProperties: { className: ["image-grid"] } },
					children: images,
				});
			} else {
				children.push(...images);
			}
			images = [];
		}

		for (const node of tree.children) {
			if (node.type === "image" || node.type === "imageReference") {
				images.push(node);
			} else if (node.type !== "text" || node.value.trim()) {
				flushImages();
				children.push(node);
			}
		}
		flushImages();
		tree.children = children;
	};
}
