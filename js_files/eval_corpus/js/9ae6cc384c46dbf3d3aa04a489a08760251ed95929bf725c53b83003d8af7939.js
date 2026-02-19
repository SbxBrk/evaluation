
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = JSON.stringify({ a: 0.8346803120302932 });
FuzzerInjectionPoint(2);
const v5 = constructor.caller;
FuzzerInjectionPoint(3);
const v6 = `
FuzzerInjectionPoint(4);
    /a(?:b)xa\ud808\udf45*/ms;
FuzzerInjectionPoint(5);
`;
FuzzerInjectionPoint(6);
JSON.stringify({ type: v6, [v3]: v5 });
FuzzerInjectionPoint(7);