'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

var jsxRuntime = require('react/jsx-runtime');

function styleInject(css, ref) {
  if ( ref === void 0 ) ref = {};
  var insertAt = ref.insertAt;

  if (!css || typeof document === 'undefined') { return; }

  var head = document.head || document.getElementsByTagName('head')[0];
  var style = document.createElement('style');
  style.type = 'text/css';

  if (insertAt === 'top') {
    if (head.firstChild) {
      head.insertBefore(style, head.firstChild);
    } else {
      head.appendChild(style);
    }
  } else {
    head.appendChild(style);
  }

  if (style.styleSheet) {
    style.styleSheet.cssText = css;
  } else {
    style.appendChild(document.createTextNode(css));
  }
}

var css_248z = ".ConfirmationModal-module_modalOverlay__Wtnau{align-items:center;background-color:rgba(0,0,0,.5);bottom:0;display:flex;justify-content:center;left:0;position:fixed;right:0;top:0;z-index:1000}.ConfirmationModal-module_modal__19W28{background:#fff8e5;border-radius:8px;box-shadow:0 4px 6px rgba(0,0,0,.1);max-width:400px;padding:2rem;width:90%}.ConfirmationModal-module_modalContent__CYvvj{text-align:center}.ConfirmationModal-module_modalContent__CYvvj h2{color:#c0cb8a;margin-bottom:1rem}.ConfirmationModal-module_modalContent__CYvvj p{color:#333;margin-bottom:1.5rem}.ConfirmationModal-module_modalButton__dHRUy{background-color:#c0cb8a;border:none;border-radius:4px;color:#333;cursor:pointer;font-size:1rem;font-weight:700;padding:.75rem 1.5rem;transition:background-color .3s ease}.ConfirmationModal-module_modalButton__dHRUy:hover{background-color:#dbe2b8}";
var styles = {"modalOverlay":"ConfirmationModal-module_modalOverlay__Wtnau","modal":"ConfirmationModal-module_modal__19W28","modalContent":"ConfirmationModal-module_modalContent__CYvvj","modalButton":"ConfirmationModal-module_modalButton__dHRUy"};
styleInject(css_248z);

var ConfirmationModal = function (_a) {
    var isOpen = _a.isOpen, _b = _a.title, title = _b === void 0 ? "Success!" : _b, _c = _a.message, message = _c === void 0 ? "Action completed successfully." : _c, onClose = _a.onClose, _d = _a.confirmText, confirmText = _d === void 0 ? "OK" : _d, className = _a.className;
    if (!isOpen)
        return null;
    return (jsxRuntime.jsx("div", { className: styles.modalOverlay, children: jsxRuntime.jsx("div", { className: "".concat(styles.modal, " ").concat(className || ''), children: jsxRuntime.jsxs("div", { className: styles.modalContent, children: [jsxRuntime.jsx("h2", { children: title }), jsxRuntime.jsx("p", { children: message }), jsxRuntime.jsx("button", { onClick: onClose, className: styles.modalButton, children: confirmText })] }) }) }));
};

exports.ConfirmationModal = ConfirmationModal;
exports.default = ConfirmationModal;
//# sourceMappingURL=index.js.map
