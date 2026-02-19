
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1;
FuzzerInjectionPoint(2);
try { v1 = WeakMap(); } catch (e) {}
FuzzerInjectionPoint(3);
const v4 = this.d8.debugger;
FuzzerInjectionPoint(4);
v4.enable(v1, v1, v4, v4);
FuzzerInjectionPoint(5);