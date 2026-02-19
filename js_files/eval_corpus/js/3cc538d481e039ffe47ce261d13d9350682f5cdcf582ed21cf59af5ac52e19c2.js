
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = {};
FuzzerInjectionPoint(2);
v1.toJSON = Date;
FuzzerInjectionPoint(3);
const v3 = JSON.stringify(v1);
FuzzerInjectionPoint(4);
const v4 = `
FuzzerInjectionPoint(5);
    /a(?:b)xa\ud808\udf45*/ms;
FuzzerInjectionPoint(6);
`;
FuzzerInjectionPoint(7);
JSON.stringify({ type: v4, c: v3 });
FuzzerInjectionPoint(8);