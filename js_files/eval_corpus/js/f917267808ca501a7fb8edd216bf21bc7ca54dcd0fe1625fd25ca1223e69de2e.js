
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v2;
FuzzerInjectionPoint(2);
try { v2 = (23)["findLastIndex"](); } catch (e) {}
FuzzerInjectionPoint(3);
const v7 = new ArrayBuffer(3499, { maxByteLength: 65537 });
FuzzerInjectionPoint(4);
const v9 = new Float64Array(v7);
FuzzerInjectionPoint(5);
v9[235] = v2;
FuzzerInjectionPoint(6);