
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
            const v11 = new WeakSet();
FuzzerInjectionPoint(10);
            function f12(a13, a14) {
FuzzerInjectionPoint(11);
                const v15 = { [a14]: v11 };
FuzzerInjectionPoint(12);
            }
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        return F0;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    f5();
FuzzerInjectionPoint(17);
    const v17 = f5();
FuzzerInjectionPoint(18);
    v17.d = v17;
FuzzerInjectionPoint(19);
    %OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(20);
    f5();
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
new F0();
FuzzerInjectionPoint(23);
new F0();
FuzzerInjectionPoint(24);