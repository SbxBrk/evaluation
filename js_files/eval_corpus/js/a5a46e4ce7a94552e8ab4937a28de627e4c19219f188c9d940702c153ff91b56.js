
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = `
FuzzerInjectionPoint(2);
    /a(?:b)xa\ud808\udf45*/musy;
FuzzerInjectionPoint(3);
`;
FuzzerInjectionPoint(4);
const t3 = (6).constructor;
FuzzerInjectionPoint(5);
const v4 = new t3();
FuzzerInjectionPoint(6);
JSON.stringify({ type: v1, b: v4 });
FuzzerInjectionPoint(7);