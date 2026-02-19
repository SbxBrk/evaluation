
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
[v0,v0];
FuzzerInjectionPoint(3);
const v4 = Array();
FuzzerInjectionPoint(4);
try { v4.findIndex(); } catch (e) {}
FuzzerInjectionPoint(5);
new Map();
FuzzerInjectionPoint(6);
gc({ execution: "async", type: "minor" });
FuzzerInjectionPoint(7);