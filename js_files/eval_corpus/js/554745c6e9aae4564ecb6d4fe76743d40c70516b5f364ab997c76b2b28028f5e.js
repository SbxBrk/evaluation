
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [13,4646,-5,49650,9,-128,-4294967297];
FuzzerInjectionPoint(2);
v2.length &&= 35320;
FuzzerInjectionPoint(3);
v2.length = ("-307942872").length;
FuzzerInjectionPoint(4);
new Int8Array(1073741824);
FuzzerInjectionPoint(5);