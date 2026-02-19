
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v4 = [27100,3260,5];
FuzzerInjectionPoint(4);
    function f5() {
FuzzerInjectionPoint(5);
        function f6(a7) {
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        if (!(v4 == f5)) {
FuzzerInjectionPoint(8);
            a = f6;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        return F0;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f5();
FuzzerInjectionPoint(13);
    f5();
FuzzerInjectionPoint(14);
    %OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(15);
    f5();
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
new F0(F0, F0);
FuzzerInjectionPoint(18);
new F0();
FuzzerInjectionPoint(19);
function F15(a17, a18) {
FuzzerInjectionPoint(20);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
function f19() {
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
F15.toString = f19;
FuzzerInjectionPoint(25);