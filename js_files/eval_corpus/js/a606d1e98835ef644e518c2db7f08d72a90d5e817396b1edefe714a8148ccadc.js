
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[1024,9];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = this.console;
FuzzerInjectionPoint(5);
v3.profile();
FuzzerInjectionPoint(6);
gc();
FuzzerInjectionPoint(7);
v3.profileEnd();
FuzzerInjectionPoint(8);