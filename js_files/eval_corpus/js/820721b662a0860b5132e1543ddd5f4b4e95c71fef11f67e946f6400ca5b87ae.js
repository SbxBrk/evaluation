
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v1 = `
FuzzerInjectionPoint(5);
    f0();
FuzzerInjectionPoint(6);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(7);
`;
FuzzerInjectionPoint(8);
try { JSON.parse(v1); } catch (e) {}
FuzzerInjectionPoint(9);