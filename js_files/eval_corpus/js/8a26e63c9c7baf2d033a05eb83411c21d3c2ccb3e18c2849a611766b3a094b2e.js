
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = this.console;
FuzzerInjectionPoint(2);
function f2(a3) {
FuzzerInjectionPoint(3);
    return f2;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v1.e = f2;
FuzzerInjectionPoint(6);
delete v1.e;
FuzzerInjectionPoint(7);
v1.trace();
FuzzerInjectionPoint(8);