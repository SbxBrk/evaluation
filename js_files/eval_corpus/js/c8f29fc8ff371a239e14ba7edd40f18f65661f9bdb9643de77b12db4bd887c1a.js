
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /[\d-\d]/si;
FuzzerInjectionPoint(2);
Object.defineProperty(v0, "flags", { writable: true, configurable: true, value: v0 });
FuzzerInjectionPoint(3);
const v2 = (257n).toString();
FuzzerInjectionPoint(4);
try { v2.concat(v0); } catch (e) {}
FuzzerInjectionPoint(5);