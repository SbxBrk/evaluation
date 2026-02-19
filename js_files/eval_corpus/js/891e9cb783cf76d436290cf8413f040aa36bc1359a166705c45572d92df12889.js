
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(3);
    const v2 = %WasmArray();
FuzzerInjectionPoint(4);
    const v4 = constructor(v0);
FuzzerInjectionPoint(5);
    try { v4.decodeURIComponent(v0); } catch (e) {}
FuzzerInjectionPoint(6);
`;
FuzzerInjectionPoint(7);
eval(v0);
FuzzerInjectionPoint(8);