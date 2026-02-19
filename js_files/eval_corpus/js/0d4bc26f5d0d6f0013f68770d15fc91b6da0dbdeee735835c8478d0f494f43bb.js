
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i3 = 0, i4 = 10; i4; i4--) {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
const v10 = [2.2250738585072014e-308,0.39263242420380107,700.9901703170863,-8.010208843780207e+307,1e-15];
FuzzerInjectionPoint(4);
const v11 = %WasmStruct();
FuzzerInjectionPoint(5);
v10.__proto__ = v11;
FuzzerInjectionPoint(6);
const v16 = new ArrayBuffer(1024, { maxByteLength: 268435441 });
FuzzerInjectionPoint(7);
const v17 = new Uint8ClampedArray(v16);
FuzzerInjectionPoint(8);
v17.set(v10);
FuzzerInjectionPoint(9);