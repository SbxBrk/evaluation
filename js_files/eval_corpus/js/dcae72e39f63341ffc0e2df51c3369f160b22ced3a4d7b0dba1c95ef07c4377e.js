
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = `
FuzzerInjectionPoint(2);
    function F2(a4, a5, a6, a7) {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
        /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(5);
        class C10 {

        }
FuzzerInjectionPoint(7);
        new Date(C10);
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    new F2(F2, "toString", F2, v1);
FuzzerInjectionPoint(10);
`;
FuzzerInjectionPoint(11);
eval(v1);