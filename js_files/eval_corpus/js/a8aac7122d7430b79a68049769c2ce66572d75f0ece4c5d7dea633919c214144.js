
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        class C2 {

        }
FuzzerInjectionPoint(5);
        for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(6);
            const v5 = "p" + v3;
FuzzerInjectionPoint(7);
            const v6 = v5 == v5;
FuzzerInjectionPoint(8);
            const v9 = 536870889n + 536870889n;
FuzzerInjectionPoint(9);
            function F10(a12, a13, a14) {
FuzzerInjectionPoint(10);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(11);
                a14(Uint32Array, v9);
FuzzerInjectionPoint(12);
            }
FuzzerInjectionPoint(13);
            C2 ^ v6;
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        return f0;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(18);
    f1();
FuzzerInjectionPoint(19);
    return f1;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f0();
FuzzerInjectionPoint(22);
f0();