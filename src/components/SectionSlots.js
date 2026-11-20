export function renderSectionSlots(content) {
  const slots = content.futureSections
    .map(
      (section) =>
        `<div id="${section.id}" class="section-slot" data-section-slot="${section.id}" aria-hidden="true"></div>`
    )
    .join('\n      ');

  return `
    <div class="section-slots" data-future-sections>
      ${slots}
    </div>
  `;
}
