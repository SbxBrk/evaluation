
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.e = 10;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v3 = new F0();
FuzzerInjectionPoint(6);
function F4(a6) {
FuzzerInjectionPoint(7);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
    function f7(a8, a9, a10) {
FuzzerInjectionPoint(9);
        for (const v11 in a6) {
FuzzerInjectionPoint(10);
            a6.hasOwnProperty(v11);
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        return F0;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    const v13 = f7(F0, f7, F0);
FuzzerInjectionPoint(15);
    f7(v13, v13, v13);
FuzzerInjectionPoint(16);
    %OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(17);
    f7();
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
new F4(v3);
FuzzerInjectionPoint(20);