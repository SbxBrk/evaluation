
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v4 = 9;
FuzzerInjectionPoint(2);
v4--;
FuzzerInjectionPoint(3);
const v6 = new SharedArrayBuffer(v4);
FuzzerInjectionPoint(4);
const v7 = new Int8Array(v6);
FuzzerInjectionPoint(5);
new Uint8Array(v7);
FuzzerInjectionPoint(6);