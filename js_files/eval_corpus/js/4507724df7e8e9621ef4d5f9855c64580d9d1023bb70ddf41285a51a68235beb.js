
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
async function* f1(a2, a3) {
FuzzerInjectionPoint(2);
    for ((() => {
FuzzerInjectionPoint(3);
            class C5 {

            }
FuzzerInjectionPoint(5);
        })();

        2349;

        ) {
FuzzerInjectionPoint(8);
        yield* Uint32Array;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return Uint32Array;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f1(Uint32Array, f1);
FuzzerInjectionPoint(13);
f1(f1, Uint32Array);
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(15);
f1();