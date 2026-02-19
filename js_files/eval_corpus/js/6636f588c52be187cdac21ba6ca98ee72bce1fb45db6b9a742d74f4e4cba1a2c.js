
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int8Array(1347059901);
FuzzerInjectionPoint(2);
const v3 = `
FuzzerInjectionPoint(3);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(4);
`;
FuzzerInjectionPoint(5);
try { JSON.parse(v3); } catch (e) {}
FuzzerInjectionPoint(6);