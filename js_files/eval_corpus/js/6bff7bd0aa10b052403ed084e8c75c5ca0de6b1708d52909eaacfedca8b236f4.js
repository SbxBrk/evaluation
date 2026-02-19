
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    let v4 = 0;
FuzzerInjectionPoint(3);
    do {
FuzzerInjectionPoint(4);
        v4++;
FuzzerInjectionPoint(5);
    } while ((() => {
FuzzerInjectionPoint(6);
            const v7 = v4 < 6;
FuzzerInjectionPoint(7);
            v7 || v7;
FuzzerInjectionPoint(8);
            return v7;
FuzzerInjectionPoint(9);
        })())
FuzzerInjectionPoint(10);
    class C9 {

    }
FuzzerInjectionPoint(12);
    return a3;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v10 = f0();
FuzzerInjectionPoint(15);
f0(v10, v10, f0);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(17);
f0();