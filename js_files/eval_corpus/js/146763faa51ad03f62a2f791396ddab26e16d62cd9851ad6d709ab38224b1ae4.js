
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return this;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
this.toString = f1;
FuzzerInjectionPoint(5);
const v2 = this.console;
FuzzerInjectionPoint(6);
try { v2.info(this); } catch (e) {}
FuzzerInjectionPoint(7);