
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    /a(?:b)xa\ud808\udf45*/musy;
FuzzerInjectionPoint(3);
    /a\nb\bc/my;
FuzzerInjectionPoint(4);
`;
FuzzerInjectionPoint(5);
JSON.parse(JSON.stringify({ type: v0 }));
FuzzerInjectionPoint(6);