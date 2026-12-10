export const DEMO = '/demo.html';

// Computed values of the given properties on the first element matching selector
export async function styleOf(page, selector, properties, pseudo = null) {
  return page.locator(selector).first().evaluate((el, [props, pseudoElement]) => {
    const cs = getComputedStyle(el, pseudoElement);
    return Object.fromEntries(props.map((p) => [p, cs.getPropertyValue(p)]));
  }, [properties, pseudo]);
}

export const isDark = (testInfo) => testInfo.project.name === 'dark';