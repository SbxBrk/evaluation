
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint8Array(1073741823);
FuzzerInjectionPoint(2);
const v4 = new Uint8Array();
FuzzerInjectionPoint(3);
v4.unit = v4;
FuzzerInjectionPoint(4);
try { (1).toLocaleString(undefined, v4); } catch (e) {}
FuzzerInjectionPoint(5);