
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = `
FuzzerInjectionPoint(2);
    function F2(a4, a5, a6, a7) {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
        a6.fontsize(F2);
FuzzerInjectionPoint(5);
        new BigUint64Array("o");
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    new F2(v1, F2, v1);
FuzzerInjectionPoint(8);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(9);
`;
FuzzerInjectionPoint(10);
eval(v1);
FuzzerInjectionPoint(11);