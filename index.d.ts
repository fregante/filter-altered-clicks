type ClickEvent = Pick<MouseEvent, 'altKey' | 'ctrlKey' | 'metaKey' | 'shiftKey'>;

export default function filterAlteredClicks<Listener>(
	handler: Listener
): Listener;

export function isAlteredClick(event: ClickEvent): boolean;
