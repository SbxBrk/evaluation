
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = this.console;
FuzzerInjectionPoint(2);
const v4 = this.console;
FuzzerInjectionPoint(3);
function f5(a6, a7) {
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v4.toString = f5;
FuzzerInjectionPoint(6);
v4.time(v4);
FuzzerInjectionPoint(7);
v2.timeEnd();
FuzzerInjectionPoint(8);