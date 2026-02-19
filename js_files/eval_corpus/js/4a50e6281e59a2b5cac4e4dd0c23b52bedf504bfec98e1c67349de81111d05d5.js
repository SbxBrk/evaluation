
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    for (let i5 = (() => {
FuzzerInjectionPoint(3);
            class C3 {

            }
FuzzerInjectionPoint(5);
            return 0;
FuzzerInjectionPoint(6);
        })();

        (() => {
FuzzerInjectionPoint(8);
            i5++;
FuzzerInjectionPoint(9);
            let v7 = 4;
FuzzerInjectionPoint(10);
            v7--;
FuzzerInjectionPoint(11);
            return i5 < v7;
FuzzerInjectionPoint(12);
        })();

        ) {
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v12 = f0(f0, f0);
FuzzerInjectionPoint(17);
f0(v12, v12);
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(19);
f0(v12, f0);