
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1024,-1786325612,88636135,12,-1956995340,268435456,-1915841940,-9007199254740992];
FuzzerInjectionPoint(2);
const v2 = %WasmStruct();
FuzzerInjectionPoint(3);
try { v0.fill(Int8Array, v2); } catch (e) {}
FuzzerInjectionPoint(4);