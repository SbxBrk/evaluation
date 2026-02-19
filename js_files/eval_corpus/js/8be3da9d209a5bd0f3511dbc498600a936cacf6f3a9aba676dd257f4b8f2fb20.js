
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    for (let i6 = 0;

        (() => {
FuzzerInjectionPoint(4);
            const v8 = i6 < 1;
FuzzerInjectionPoint(5);
            class C9 {

                f = Uint8ClampedArray;

            }
FuzzerInjectionPoint(8);
            return v8;
FuzzerInjectionPoint(9);
        })();

        i6++) {
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return Uint16Array.length;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v15 = f1(f1, f1, Uint8ClampedArray);
FuzzerInjectionPoint(15);
f1(f1, v15, v15);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(17);
f1();