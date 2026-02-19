
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [10,0,536870887,16,10000,65535];
FuzzerInjectionPoint(2);
const v2 = `
FuzzerInjectionPoint(3);
    /a(?:b)xa\ud808\udf45*/musy;
FuzzerInjectionPoint(4);
`;
FuzzerInjectionPoint(5);
JSON.parse(JSON.stringify({ type: v2, [v1]: 14 }));
FuzzerInjectionPoint(6);