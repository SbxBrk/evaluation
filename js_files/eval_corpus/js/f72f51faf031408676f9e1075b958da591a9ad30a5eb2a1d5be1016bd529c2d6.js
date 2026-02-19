
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = Array(4096);
FuzzerInjectionPoint(2);
v3.c = v3;
FuzzerInjectionPoint(3);
v3.fill(Infinity);
FuzzerInjectionPoint(4);
const v5 = `
FuzzerInjectionPoint(5);
    /a(?:b)xa\ud808\udf45*/musy;
FuzzerInjectionPoint(6);
`;
FuzzerInjectionPoint(7);
JSON.stringify({ type: v5, b: v3 });
FuzzerInjectionPoint(8);