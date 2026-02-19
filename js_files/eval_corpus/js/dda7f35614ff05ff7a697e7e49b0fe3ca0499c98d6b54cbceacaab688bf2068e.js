
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    const v2 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(3);
    class C3 extends Set {

        [v2] = v2;

    }
FuzzerInjectionPoint(6);
`;
FuzzerInjectionPoint(7);
eval(v0);