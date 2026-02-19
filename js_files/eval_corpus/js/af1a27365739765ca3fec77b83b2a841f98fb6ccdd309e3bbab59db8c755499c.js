
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [129,-4,7,-256,-21410,2147483648,127,2147483647];
FuzzerInjectionPoint(2);
const v5 = new ArrayBuffer(540, { maxByteLength: 540 });
FuzzerInjectionPoint(3);
const v7 = new Float64Array(v5);
FuzzerInjectionPoint(4);
v7.set(v0);
FuzzerInjectionPoint(5);