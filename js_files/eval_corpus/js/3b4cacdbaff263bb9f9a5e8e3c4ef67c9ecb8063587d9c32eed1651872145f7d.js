
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int16Array(127, 127, 127);
FuzzerInjectionPoint(2);
const t1 = v2.constructor;
FuzzerInjectionPoint(3);
const v5 = new t1(120);
FuzzerInjectionPoint(4);
const v10 = new ArrayBuffer(127, { maxByteLength: 1073741825 });
FuzzerInjectionPoint(5);
const v11 = new Uint8ClampedArray(v10);
FuzzerInjectionPoint(6);
v11.set(v5);
FuzzerInjectionPoint(7);