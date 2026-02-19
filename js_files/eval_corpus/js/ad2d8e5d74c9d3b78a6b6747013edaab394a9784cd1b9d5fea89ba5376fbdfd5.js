
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = `
FuzzerInjectionPoint(2);
    +Int32Array;
FuzzerInjectionPoint(3);
`;
FuzzerInjectionPoint(4);
eval() <= v1;
FuzzerInjectionPoint(5);