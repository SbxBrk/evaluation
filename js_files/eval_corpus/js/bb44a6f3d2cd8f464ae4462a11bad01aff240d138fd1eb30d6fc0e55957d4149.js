
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = JSON.stringify({ a: 0.8346803120302932 });
FuzzerInjectionPoint(2);
const v4 = `
FuzzerInjectionPoint(3);
    /a(?:b)xa\ud808\udf45*/ms;
FuzzerInjectionPoint(4);
`;
FuzzerInjectionPoint(5);
JSON.stringify({ type: v4, c: v3 });
FuzzerInjectionPoint(6);