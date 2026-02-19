
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v6 = `
FuzzerInjectionPoint(5);
    function F7(a9, a10, a11, a12) {
FuzzerInjectionPoint(6);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    function f13() {
FuzzerInjectionPoint(9);
        F7(v6, F7);
FuzzerInjectionPoint(10);
        return f13;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    Object.defineProperty(BigUint64Array, f13, { configurable: true, enumerable: true, value: F1 });
FuzzerInjectionPoint(13);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(14);
`;
FuzzerInjectionPoint(15);
eval(v6);
FuzzerInjectionPoint(16);