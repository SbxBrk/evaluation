
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = this.console;
FuzzerInjectionPoint(5);
v4[F0] = undefined;
FuzzerInjectionPoint(6);
v4.trace();
FuzzerInjectionPoint(7);