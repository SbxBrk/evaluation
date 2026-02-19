
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    function f1(a2, a3) {
FuzzerInjectionPoint(3);
        return a3;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(6);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(7);
`;
FuzzerInjectionPoint(8);
this.unescape(v0);
FuzzerInjectionPoint(9);