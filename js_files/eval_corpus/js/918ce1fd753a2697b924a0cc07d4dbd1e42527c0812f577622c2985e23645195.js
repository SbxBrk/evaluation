
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new BigInt64Array(16);
FuzzerInjectionPoint(2);
let v4 = v3.join(15);
FuzzerInjectionPoint(3);
v4--;
FuzzerInjectionPoint(4);