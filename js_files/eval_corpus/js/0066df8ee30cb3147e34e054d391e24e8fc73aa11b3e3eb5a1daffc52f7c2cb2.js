
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = %WasmArray();
FuzzerInjectionPoint(2);
const v2 = [2.2250738585072014e-308,0.39263242420380107,700.9901703170863,-8.010208843780207e+307,1e-15];
FuzzerInjectionPoint(3);
v2.__proto__ = v1;
FuzzerInjectionPoint(4);
const v7 = new SharedArrayBuffer(1453, { maxByteLength: 1453 });
FuzzerInjectionPoint(5);
const v8 = new Float32Array(v7);
FuzzerInjectionPoint(6);
v8.set(v2);
FuzzerInjectionPoint(7);