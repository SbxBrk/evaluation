
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.h = 64;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v3 = new F0();
FuzzerInjectionPoint(6);
delete v3.h;
FuzzerInjectionPoint(7);
function F5(a7, a8, a9, a10) {
FuzzerInjectionPoint(8);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
    a8.h = a8;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
new F5(F0, v3);
FuzzerInjectionPoint(12);