
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = Array(4096);
FuzzerInjectionPoint(2);
v4[396] = 2647;
FuzzerInjectionPoint(3);
v4[1927] = Infinity;
FuzzerInjectionPoint(4);
const v5 = `
FuzzerInjectionPoint(5);
    /a(?:b)xa\ud808\udf45*/musy;
FuzzerInjectionPoint(6);
`;
FuzzerInjectionPoint(7);
JSON.stringify({ type: v5, b: v4 });
FuzzerInjectionPoint(8);