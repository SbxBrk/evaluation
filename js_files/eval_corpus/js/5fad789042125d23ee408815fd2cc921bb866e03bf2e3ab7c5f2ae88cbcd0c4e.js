
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 2147483648;
FuzzerInjectionPoint(2);
const v1 = `
FuzzerInjectionPoint(3);
    v0 ^= v0;
FuzzerInjectionPoint(4);
`;
FuzzerInjectionPoint(5);
const t4 = eval.bind(v1);
FuzzerInjectionPoint(6);
t4(v1);
FuzzerInjectionPoint(7);