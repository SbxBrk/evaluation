
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    function F1(a3, a4, a5, a6) {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
        a3.replaceAll(F1);
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    function f8() {
FuzzerInjectionPoint(7);
        const v9 = new F1(v0);
FuzzerInjectionPoint(8);
        v9(v0);
FuzzerInjectionPoint(9);
        v9();
FuzzerInjectionPoint(10);
        return v0;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    try { f8(); } catch (e) {}
FuzzerInjectionPoint(13);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(14);
`;
FuzzerInjectionPoint(15);
eval(v0);
FuzzerInjectionPoint(16);