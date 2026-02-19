
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.g = 8;
FuzzerInjectionPoint(4);
    this.f = 8;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v3 = new F0();
FuzzerInjectionPoint(7);
delete v3.f;
FuzzerInjectionPoint(8);
for (const v5 in v3) {
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);