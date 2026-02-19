
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = -163530867 * -163530867;
FuzzerInjectionPoint(2);
const v3 = Array();
FuzzerInjectionPoint(3);
v3[106] = v1;
FuzzerInjectionPoint(4);
const v9 = new SharedArrayBuffer(1453, { maxByteLength: 1453 });
FuzzerInjectionPoint(5);
const v10 = new Uint8Array(v9);
FuzzerInjectionPoint(6);
v10.set(v3);
FuzzerInjectionPoint(7);