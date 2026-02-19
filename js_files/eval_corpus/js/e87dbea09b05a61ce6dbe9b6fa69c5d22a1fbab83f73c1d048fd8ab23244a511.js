
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = %WasmArray();
FuzzerInjectionPoint(2);
const v3 = Reflect.getPrototypeOf(v1);
FuzzerInjectionPoint(3);
const v4 = [2.2250738585072014e-308,0.39263242420380107,700.9901703170863,-8.010208843780207e+307,1e-15];
FuzzerInjectionPoint(4);
v4.__proto__ = v3;
FuzzerInjectionPoint(5);
const v9 = new SharedArrayBuffer(1453, { maxByteLength: 1453 });
FuzzerInjectionPoint(6);
const v10 = new Float32Array(v9);
FuzzerInjectionPoint(7);
v10.set(v4);
FuzzerInjectionPoint(8);