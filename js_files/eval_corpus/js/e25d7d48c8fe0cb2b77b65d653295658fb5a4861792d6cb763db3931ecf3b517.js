
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigInt64Array(10);
FuzzerInjectionPoint(2);
v2.toLocaleString();
FuzzerInjectionPoint(3);
let v4 = 256;
FuzzerInjectionPoint(4);
v4--;
FuzzerInjectionPoint(5);
const v7 = new Uint8ClampedArray(v4);
FuzzerInjectionPoint(6);
v7.toLocaleString("number");
FuzzerInjectionPoint(7);