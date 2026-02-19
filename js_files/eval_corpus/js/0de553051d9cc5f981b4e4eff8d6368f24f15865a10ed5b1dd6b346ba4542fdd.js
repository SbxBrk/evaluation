
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
const v2 = this.console;
FuzzerInjectionPoint(4);
const v4 = this.console;
FuzzerInjectionPoint(5);
v4[Symbol.toPrimitive] = f0;
FuzzerInjectionPoint(6);
v4.time();
FuzzerInjectionPoint(7);
v4.time(v4);
FuzzerInjectionPoint(8);
v2.timeEnd();
FuzzerInjectionPoint(9);