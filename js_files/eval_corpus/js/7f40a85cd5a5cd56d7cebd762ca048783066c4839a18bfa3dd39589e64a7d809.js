
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = `
FuzzerInjectionPoint(2);
    function f2() {
FuzzerInjectionPoint(3);
        return f2;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(6);
    ("10000").matchAll(f2);
FuzzerInjectionPoint(7);
`;
FuzzerInjectionPoint(8);
v1.toLocaleUpperCase();
FuzzerInjectionPoint(9);
eval(v1);
FuzzerInjectionPoint(10);