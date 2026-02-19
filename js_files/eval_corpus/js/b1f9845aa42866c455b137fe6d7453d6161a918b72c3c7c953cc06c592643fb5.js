
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new Int16Array(2891);
FuzzerInjectionPoint(2);
for (const v5 in v4) {
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
let v6 = 13486;
FuzzerInjectionPoint(5);
v6 % 512;
FuzzerInjectionPoint(6);
++v6;
FuzzerInjectionPoint(7);