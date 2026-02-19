
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = %WasmArray();
FuzzerInjectionPoint(2);
const v2 = Reflect.getPrototypeOf(v0);
FuzzerInjectionPoint(3);
const v3 = [2.2250738585072014e-308,0.39263242420380107,700.9901703170863,-8.010208843780207e+307,1e-15];
FuzzerInjectionPoint(4);
v3.__proto__ = v2;
FuzzerInjectionPoint(5);
const v8 = new SharedArrayBuffer(1453, { maxByteLength: 1453 });
FuzzerInjectionPoint(6);
const v10 = new Uint8Array(v8);
FuzzerInjectionPoint(7);
v10.set(v3);
FuzzerInjectionPoint(8);