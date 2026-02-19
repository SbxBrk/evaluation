
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = `
FuzzerInjectionPoint(2);
    function F4(a6, a7, a8, a9) {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
        a6.charCodeAt(a8);
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    new F4(v3, F4, v3);
FuzzerInjectionPoint(7);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(8);
`;
FuzzerInjectionPoint(9);
eval(v3);
FuzzerInjectionPoint(10);