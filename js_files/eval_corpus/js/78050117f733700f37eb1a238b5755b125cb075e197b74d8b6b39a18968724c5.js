
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-877.6336119545809,Infinity];
FuzzerInjectionPoint(2);
const v5 = new SharedArrayBuffer(153, { maxByteLength: 1991073765 });
FuzzerInjectionPoint(3);
const v6 = %WasmStruct();
FuzzerInjectionPoint(4);
v1.__proto__ = v6;
FuzzerInjectionPoint(5);
const v8 = new Uint32Array(v5);
FuzzerInjectionPoint(6);
v8.set(v1);
FuzzerInjectionPoint(7);