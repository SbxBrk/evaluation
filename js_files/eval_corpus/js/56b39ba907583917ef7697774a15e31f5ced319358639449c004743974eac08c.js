
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    function F1(a3, a4, a5, a6) {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
        class C7 {

        }
FuzzerInjectionPoint(6);
        try { JSON.rawJSON(C7); } catch (e) {}
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    new F1(F1, v0, v0, F1);
FuzzerInjectionPoint(9);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(10);
`;
FuzzerInjectionPoint(11);
eval(v0);