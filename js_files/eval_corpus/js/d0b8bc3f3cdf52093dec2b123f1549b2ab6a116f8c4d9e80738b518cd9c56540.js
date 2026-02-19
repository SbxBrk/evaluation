
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [8];
FuzzerInjectionPoint(2);
const v4 = `
FuzzerInjectionPoint(3);
    new Proxy(undefined, {});
FuzzerInjectionPoint(4);
`;
FuzzerInjectionPoint(5);
const v9 = JSON.stringify(v3, v3, v4);
FuzzerInjectionPoint(6);
try { JSON.parse(v9, Symbol); } catch (e) {}
FuzzerInjectionPoint(7);