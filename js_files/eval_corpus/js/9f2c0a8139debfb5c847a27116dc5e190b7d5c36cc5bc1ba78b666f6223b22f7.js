
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    /ab|ca\b!/musy;
FuzzerInjectionPoint(3);
`;
FuzzerInjectionPoint(4);
JSON.parse(JSON.stringify({ type: v0 }));
FuzzerInjectionPoint(5);