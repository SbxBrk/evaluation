
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = %WasmArray();
FuzzerInjectionPoint(2);
const v1 = [2.2250738585072014e-308,0.39263242420380107,700.9901703170863,-8.010208843780207e+307,1e-15];
FuzzerInjectionPoint(3);
v1.__proto__ = v0;
FuzzerInjectionPoint(4);
const v6 = new SharedArrayBuffer(1453, { maxByteLength: 1453 });
FuzzerInjectionPoint(5);
const v8 = new Uint8Array(v6);
FuzzerInjectionPoint(6);
v8.set(v1);
FuzzerInjectionPoint(7);