
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new ArrayBuffer(1024, { maxByteLength: 1073741825 });
FuzzerInjectionPoint(2);
v5.resize();
FuzzerInjectionPoint(3);
const v7 = new Uint8ClampedArray(v5);
FuzzerInjectionPoint(4);
Symbol.apply([4,-61572,9,1957989437,1073741824,128,-2], v7);
FuzzerInjectionPoint(5);