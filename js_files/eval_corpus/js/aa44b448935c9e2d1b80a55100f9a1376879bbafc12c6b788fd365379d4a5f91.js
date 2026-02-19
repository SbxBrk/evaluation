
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
            v11.trimLeft();
FuzzerInjectionPoint(11);
            a6.hasOwnProperty(v11);
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        return F0;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    f7();
FuzzerInjectionPoint(16);
    f7();
FuzzerInjectionPoint(17);
    %OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(18);
    f7();
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
new F4(v3);
FuzzerInjectionPoint(21);