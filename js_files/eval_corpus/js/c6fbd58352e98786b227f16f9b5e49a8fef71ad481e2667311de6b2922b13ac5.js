
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(2164, { maxByteLength: 2164 });
FuzzerInjectionPoint(2);
const v6 = new Uint8ClampedArray(v5);
FuzzerInjectionPoint(3);
new Int16Array(v6);
FuzzerInjectionPoint(4);
let v9 = -663532.7850352083;
FuzzerInjectionPoint(5);
v9++;
FuzzerInjectionPoint(6);