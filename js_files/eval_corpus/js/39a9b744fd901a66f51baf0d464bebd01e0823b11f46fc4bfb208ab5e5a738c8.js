
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
const v3 = ([v0,52.41446876985333])[1];
FuzzerInjectionPoint(3);
const v4 = [v0,v0,v0];
FuzzerInjectionPoint(4);
v4.constructor = v3;
FuzzerInjectionPoint(5);
try { v4.slice(v3); } catch (e) {}
FuzzerInjectionPoint(6);