
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        const v2 = f1.toLocaleString();
FuzzerInjectionPoint(4);
        const v3 = /f/ug;
FuzzerInjectionPoint(5);
        v2.replace(v3, /xyz{1,}^xxx$/vgy);
FuzzerInjectionPoint(6);
        return v3;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f1();
FuzzerInjectionPoint(9);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(10);
`;
FuzzerInjectionPoint(11);
eval(v0);
FuzzerInjectionPoint(12);