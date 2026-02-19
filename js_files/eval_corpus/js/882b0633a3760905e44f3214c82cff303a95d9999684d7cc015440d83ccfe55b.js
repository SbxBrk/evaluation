
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 0;
FuzzerInjectionPoint(2);
v0++;
FuzzerInjectionPoint(3);
const v2 = `
FuzzerInjectionPoint(4);
    +v0;
FuzzerInjectionPoint(5);
    /h\ud808\udf45*/mdy;
FuzzerInjectionPoint(6);
`;
FuzzerInjectionPoint(7);
eval() <= v2;
FuzzerInjectionPoint(8);