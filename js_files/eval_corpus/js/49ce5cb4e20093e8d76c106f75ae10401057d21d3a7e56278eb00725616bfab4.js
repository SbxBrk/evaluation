
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [13,4646,-5,49650,9,-128,-4294967297];
FuzzerInjectionPoint(2);
v0.fill();
FuzzerInjectionPoint(3);
v0.length &&= 35320;
FuzzerInjectionPoint(4);
const v5 = new Int8Array(1073741824);
FuzzerInjectionPoint(5);
try { v5.filter(); } catch (e) {}
FuzzerInjectionPoint(6);