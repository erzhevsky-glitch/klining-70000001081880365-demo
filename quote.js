const requestForm = document.querySelector('#quote-form');
requestForm.addEventListener('submit', event => {
  event.preventDefault();
  const input = new FormData(requestForm);
  const destination = new URL(requestForm.dataset.contact);
  const area = input.get('area');
  const details = area ? ' Площадь квартиры – ' + area + ' м².' : '';
  destination.searchParams.set('text', 'Здравствуйте! Хочу рассчитать уборку в Хабаровске. Вид работ – ' + input.get('service') + '.' + details + ' Подскажите, пожалуйста, что входит в услугу, стоимость и возможные даты.');
  window.open(destination.href, '_blank', 'noopener,noreferrer');
});
