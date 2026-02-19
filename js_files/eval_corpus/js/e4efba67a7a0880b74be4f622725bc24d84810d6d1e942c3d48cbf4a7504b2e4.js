
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    const v1 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(3);
    function f2() {
FuzzerInjectionPoint(4);
        f2.toLocaleString(f2, v1).replace(/Q0k/ug, /xyz{1,}^xxx$/vgy);
FuzzerInjectionPoint(5);
        return v0;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f2();
FuzzerInjectionPoint(8);
`;
FuzzerInjectionPoint(9);
eval(v0);
FuzzerInjectionPoint(10);