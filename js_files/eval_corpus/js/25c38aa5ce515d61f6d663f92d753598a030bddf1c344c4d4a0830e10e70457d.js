
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        return v0;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(6);
`;
FuzzerInjectionPoint(7);
try { JSON.parse(v0); } catch (e) {}
FuzzerInjectionPoint(8);