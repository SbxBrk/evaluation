
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2147483648,15,128,-65536,4096,256,15,16,-11456,4294967295];
FuzzerInjectionPoint(2);
const v1 = %WasmStruct();
FuzzerInjectionPoint(3);
try { v0.includes(v1, v1); } catch (e) {}
FuzzerInjectionPoint(4);