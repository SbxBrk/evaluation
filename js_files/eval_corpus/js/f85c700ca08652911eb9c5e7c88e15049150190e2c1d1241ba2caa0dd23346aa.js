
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
        new C4();
FuzzerInjectionPoint(6);
        function F6(a8, a9) {
FuzzerInjectionPoint(7);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
            for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(9);
                `function${Int32Array}58136${257}p${null}symbol`;
FuzzerInjectionPoint(10);
            }
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        const v14 = new F6(f2, a1);
FuzzerInjectionPoint(13);
        return v14;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(16);
    f2();
FuzzerInjectionPoint(17);
    return f0;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f0(f0);
FuzzerInjectionPoint(20);
f0();