
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new ArrayBuffer(1024, { maxByteLength: 1073741825 });
FuzzerInjectionPoint(2);
const v6 = new Uint8ClampedArray(v5);
FuzzerInjectionPoint(3);
v6.join(v6);
FuzzerInjectionPoint(4);
Float32Array.from(v6);
FuzzerInjectionPoint(5);
const v11 = new Float32Array(1889);
FuzzerInjectionPoint(6);
v11.lastIndexOf();
FuzzerInjectionPoint(7);