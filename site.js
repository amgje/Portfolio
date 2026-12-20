(function () {
  // Builds the email links in the browser so the address is not sitting in the page source for spam bots.
  var addr = ['hello', 'pymatician.co.uk'].join('@');
  var body = 'Hello,\n\nAbout my data:\n- What the data is:\n- What I want to get from it:\n- Roughly how much there is, and the file format:\n';
  var cta = 'mailto:' + addr + '?subject=' + encodeURIComponent('Dataset enquiry') + '&body=' + encodeURIComponent(body);
  var els = document.querySelectorAll('[data-email]');
  for (var i = 0; i < els.length; i++) {
    var el = els[i];
    if (el.getAttribute('data-email') === 'text') {
      el.textContent = addr;
      el.href = 'mailto:' + addr;
    } else {
      el.href = cta;
    }
  }
})();
