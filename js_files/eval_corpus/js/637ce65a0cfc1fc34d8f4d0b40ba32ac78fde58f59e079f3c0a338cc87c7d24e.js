
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    /([\xf0\x9f\x92\xa9-\xf4\x8f\xbf\xbf]lU)/udgy;
FuzzerInjectionPoint(3);
    const v2 = %WasmArray();
FuzzerInjectionPoint(4);
    const v4 = constructor(v0, constructor, constructor);
FuzzerInjectionPoint(5);
    try { v4.decodeURIComponent(v0); } catch (e) {}
FuzzerInjectionPoint(6);
`;
FuzzerInjectionPoint(7);
eval(v0);
FuzzerInjectionPoint(8);