
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.610665372462778];
FuzzerInjectionPoint(2);
v0[0] = v0;
FuzzerInjectionPoint(3);
v0[70] = [-844358.5834518212,355.98561589540554,-Infinity,0.5675019485949555,-530093.9419131596,0.4978927233044157,2.2250738585072014e-308,-2.0];
FuzzerInjectionPoint(4);
try { v0.toLocaleString(v0); } catch (e) {}
FuzzerInjectionPoint(5);