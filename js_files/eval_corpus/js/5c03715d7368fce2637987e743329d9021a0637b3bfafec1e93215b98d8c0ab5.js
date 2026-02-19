
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.f = 9223372036854775807;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v3 = new F0();
FuzzerInjectionPoint(6);
const v4 = `
FuzzerInjectionPoint(7);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(8);
`;
FuzzerInjectionPoint(9);
JSON.stringify(v3, JSON, v4);
FuzzerInjectionPoint(10);