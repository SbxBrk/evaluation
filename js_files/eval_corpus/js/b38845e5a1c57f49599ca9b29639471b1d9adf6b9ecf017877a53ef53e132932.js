
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Symbol.match;
FuzzerInjectionPoint(2);
function f3(a4, a5) {
FuzzerInjectionPoint(3);
    const v6 = `
FuzzerInjectionPoint(4);
        /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(5);
    `;
FuzzerInjectionPoint(6);
    const v12 = {

        [v6]: "number",

        [v1]() {
FuzzerInjectionPoint(9);
        },

        get f() {
FuzzerInjectionPoint(11);
            try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    const v13 = { ...v12 };
FuzzerInjectionPoint(15);
    return Symbol;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
new Promise(f3);