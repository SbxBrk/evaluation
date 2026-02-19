
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(3);
        v2 * 2;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    function f4() {
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    function f5() {
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    const v6 = [];
FuzzerInjectionPoint(10);
    class C7 extends f5 {

        static 268435441 = v6;

        get h() {
FuzzerInjectionPoint(13);
            f5();
FuzzerInjectionPoint(14);
            f4();
FuzzerInjectionPoint(15);
        }

    }
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f0.prototype.constructor();
FuzzerInjectionPoint(19);
f0();
FuzzerInjectionPoint(20);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(21);
f0();