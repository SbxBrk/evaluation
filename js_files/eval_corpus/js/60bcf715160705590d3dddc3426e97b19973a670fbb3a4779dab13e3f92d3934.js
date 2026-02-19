
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [-877.6336119545809,Infinity];
FuzzerInjectionPoint(2);
const v6 = new SharedArrayBuffer(153, { maxByteLength: 1991073765 });
FuzzerInjectionPoint(3);
const v7 = %WasmStruct();
FuzzerInjectionPoint(4);
v2.__proto__ = v7;
FuzzerInjectionPoint(5);
const v8 = new Int16Array(v6);
FuzzerInjectionPoint(6);
v8.set(v2);
FuzzerInjectionPoint(7);