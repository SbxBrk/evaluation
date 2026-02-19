
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = 9223372036854775807 === 9223372036854775807;
FuzzerInjectionPoint(2);
const v2 = `
FuzzerInjectionPoint(3);
    /a(?:b)xa\ud808\udf45*/musy;
FuzzerInjectionPoint(4);
`;
FuzzerInjectionPoint(5);
const t4 = v1.constructor;
FuzzerInjectionPoint(6);
const v5 = new t4();
FuzzerInjectionPoint(7);
JSON.stringify({ type: v2, b: v5 });
FuzzerInjectionPoint(8);