
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = Array(4096);
FuzzerInjectionPoint(2);
v3[1886] = -5.0;
FuzzerInjectionPoint(3);
const v4 = `
FuzzerInjectionPoint(4);
    /a(?:b)xa\ud808\udf45*/musy;
FuzzerInjectionPoint(5);
`;
FuzzerInjectionPoint(6);
JSON.stringify({ type: v4, b: v3 });
FuzzerInjectionPoint(7);