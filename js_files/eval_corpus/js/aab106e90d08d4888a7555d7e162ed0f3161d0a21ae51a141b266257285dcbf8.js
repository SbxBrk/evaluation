
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = `
FuzzerInjectionPoint(2);
    /a(?:b)xa\ud808\udf45*/musy;
FuzzerInjectionPoint(3);
`;
FuzzerInjectionPoint(4);
const t3 = (6).constructor;
FuzzerInjectionPoint(5);
const v5 = new t3(Uint8ClampedArray);
FuzzerInjectionPoint(6);
JSON.stringify({ type: v2, b: v5 });
FuzzerInjectionPoint(7);