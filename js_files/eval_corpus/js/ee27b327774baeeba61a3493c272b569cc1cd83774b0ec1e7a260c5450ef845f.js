
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = `
FuzzerInjectionPoint(5);
    function F3(a5, a6, a7, a8) {
FuzzerInjectionPoint(6);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    F3 <= F0;
FuzzerInjectionPoint(9);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(10);
`;
FuzzerInjectionPoint(11);
eval(v2);
FuzzerInjectionPoint(12);