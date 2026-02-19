
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = -(-11);
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    function f3() {
FuzzerInjectionPoint(4);
        class C4 {

        }
FuzzerInjectionPoint(6);
        for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(7);
            const v6 = v1 + v5;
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
            C4 ^ v6;
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        return C4;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(18);
    f3();
FuzzerInjectionPoint(19);
    return v1;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f2();
FuzzerInjectionPoint(22);
f2();