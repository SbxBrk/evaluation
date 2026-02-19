
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i2 = 0, i3 = 10; i3; i3--) {

}

const v9 = [2.2250738585072014e-308,0.39263242420380107,700.9901703170863,-8.010208843780207e+307,1e-15];

const v10 = %WasmStruct();

v9.__proto__ = v10;

const v13 = constructor().Float16Array;

const v18 = new ArrayBuffer(1024, { maxByteLength: 268435441 });

const v19 = new v13(v18);

v19.set(v9);