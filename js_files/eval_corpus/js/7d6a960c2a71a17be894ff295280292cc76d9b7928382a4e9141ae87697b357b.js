
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function f2() {
FuzzerInjectionPoint(3);
        class C4 extends Set {

        }
FuzzerInjectionPoint(5);
        const v5 = new C4();
FuzzerInjectionPoint(6);
        function F6(a8, a9) {
FuzzerInjectionPoint(7);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
            C4.__proto__ = v5;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        new F6();
FuzzerInjectionPoint(11);
        return f2;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(14);
    f2();
FuzzerInjectionPoint(15);
    return f0;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
f0();