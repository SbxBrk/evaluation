
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    const v3 = `
FuzzerInjectionPoint(3);
        function F4(a6, a7) {
FuzzerInjectionPoint(4);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(7);
    `;
FuzzerInjectionPoint(8);
    return v3;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
Number.toString = f1;
FuzzerInjectionPoint(11);
const v10 = (32).constructor;
FuzzerInjectionPoint(12);
v10.parseInt(v10, 32);
FuzzerInjectionPoint(13);