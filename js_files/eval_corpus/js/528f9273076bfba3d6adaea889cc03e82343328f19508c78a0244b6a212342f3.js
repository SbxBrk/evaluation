
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = this.console;
FuzzerInjectionPoint(2);
v1.profile();
FuzzerInjectionPoint(3);
v1.profileEnd();
FuzzerInjectionPoint(4);
function F4(a6, a7) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F4();
FuzzerInjectionPoint(8);