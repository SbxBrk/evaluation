
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = %WasmArray();
FuzzerInjectionPoint(2);
const v4 = Reflect.getPrototypeOf(v2);
FuzzerInjectionPoint(3);
const v5 = [2.2250738585072014e-308,0.39263242420380107,700.9901703170863,-8.010208843780207e+307,1e-15];
FuzzerInjectionPoint(4);
v5.__proto__ = v4;
FuzzerInjectionPoint(5);
const v9 = new SharedArrayBuffer(1453, { maxByteLength: 15608 });
FuzzerInjectionPoint(6);
const v10 = new Int16Array(v9);
FuzzerInjectionPoint(7);
v10.set(v5);
FuzzerInjectionPoint(8);