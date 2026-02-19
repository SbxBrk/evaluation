
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-62598,-4587,2,127,41190,-9223372036854775807,29790,-29194,-220252465,-268435456];
FuzzerInjectionPoint(2);
const v2 = `
FuzzerInjectionPoint(3);
    /a(?:b)xa\ud808\udf45*/musy;
FuzzerInjectionPoint(4);
`;
FuzzerInjectionPoint(5);
JSON.stringify({ type: v2, [v1]: 14 });
FuzzerInjectionPoint(6);