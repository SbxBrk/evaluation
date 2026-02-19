
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = `
FuzzerInjectionPoint(2);
    function F5(a7, a8, a9, a10) {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    function f11() {
FuzzerInjectionPoint(6);
        new F5(v4, F5, v4, f11);
FuzzerInjectionPoint(7);
        return f11;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(10);
    ("10000").matchAll(f11);
FuzzerInjectionPoint(11);
`;
FuzzerInjectionPoint(12);
eval(v4);
FuzzerInjectionPoint(13);