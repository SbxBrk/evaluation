
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array(12);
FuzzerInjectionPoint(2);
const v4 = %WasmStruct();
FuzzerInjectionPoint(3);
v2.__proto__ = v4;
FuzzerInjectionPoint(4);
const v8 = new ArrayBuffer(3499, { maxByteLength: 65537 });
FuzzerInjectionPoint(5);
const v10 = new Float64Array(v8);
FuzzerInjectionPoint(6);
v10.set(v2);
FuzzerInjectionPoint(7);