
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(3);
    const v4 = Array(255);
FuzzerInjectionPoint(4);
    class C5 {

    }
FuzzerInjectionPoint(6);
    v4 <= (v4 + C5);
FuzzerInjectionPoint(7);
`;
FuzzerInjectionPoint(8);
eval(v0);