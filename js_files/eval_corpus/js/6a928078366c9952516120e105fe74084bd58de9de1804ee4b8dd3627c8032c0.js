
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = constructor(constructor, constructor, constructor);
FuzzerInjectionPoint(2);
const v2 = `
FuzzerInjectionPoint(3);
    with (Uint16Array) {
FuzzerInjectionPoint(4);
        typeof v1;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
`;
FuzzerInjectionPoint(7);
const t6 = eval.bind();
FuzzerInjectionPoint(8);
t6(v2);
FuzzerInjectionPoint(9);