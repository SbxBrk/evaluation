
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /V(a\1)(?:a?)?/ugiy;
FuzzerInjectionPoint(2);
const v1 = `
FuzzerInjectionPoint(3);
    function f2() {
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    delete v0[f2];
FuzzerInjectionPoint(6);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(7);
`;
FuzzerInjectionPoint(8);
eval(v1);
FuzzerInjectionPoint(9);