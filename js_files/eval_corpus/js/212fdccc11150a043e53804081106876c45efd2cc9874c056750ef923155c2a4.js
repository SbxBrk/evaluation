
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [53896,2,16,536870887,2146392764,4294967297,-4294967295];
FuzzerInjectionPoint(2);
const v3 = new Date();
FuzzerInjectionPoint(3);
try { v3.setMonth(v1, -2444n); } catch (e) {}
FuzzerInjectionPoint(4);