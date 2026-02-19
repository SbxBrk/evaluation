
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function* f2(a3, a4, a5) {
FuzzerInjectionPoint(5);
    for (let i8 = 0, i9 = 10;

        (() => {
FuzzerInjectionPoint(7);
            const v10 = i8 < i9;
FuzzerInjectionPoint(8);
            v10 && v10;
FuzzerInjectionPoint(9);
            return v10;
FuzzerInjectionPoint(10);
        })();

        i8++) {
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    yield* F0;
FuzzerInjectionPoint(14);
    return a4;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f2();
FuzzerInjectionPoint(17);
f2();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(19);
f2();