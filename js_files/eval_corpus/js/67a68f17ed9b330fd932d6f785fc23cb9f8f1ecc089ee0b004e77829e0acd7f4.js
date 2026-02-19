
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    class C4 {

    }
FuzzerInjectionPoint(4);
    for (const v5 in C4) {
FuzzerInjectionPoint(5);
        C4[v5];
FuzzerInjectionPoint(6);
        let v7 = 0;
FuzzerInjectionPoint(7);
        do {
FuzzerInjectionPoint(8);
            v7++;
FuzzerInjectionPoint(9);
        } while ((() => {
FuzzerInjectionPoint(10);
                function f9(a10, a11, a12) {
FuzzerInjectionPoint(11);
                }
FuzzerInjectionPoint(12);
                return v7;
FuzzerInjectionPoint(13);
            })())
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return C4;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v13 = f0(f0, f0, f0);
FuzzerInjectionPoint(18);
const v14 = f0(f0, f0, v13);
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(20);
f0(v14, v14, v13);