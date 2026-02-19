
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.f = 536870887;
FuzzerInjectionPoint(4);
    this.d = 536870887;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v3 = new F0();
FuzzerInjectionPoint(7);
for (const v4 in v3) {
FuzzerInjectionPoint(8);
    v4 in v3;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);