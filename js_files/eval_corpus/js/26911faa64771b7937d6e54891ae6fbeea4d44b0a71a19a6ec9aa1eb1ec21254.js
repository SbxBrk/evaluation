
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    for (let i4 = -9007199254740990, i5 = 10;

        i5;

        (() => {
FuzzerInjectionPoint(5);
            const v8 = --i5;
FuzzerInjectionPoint(6);
            const v10 = new Int32Array(a1, i5);
FuzzerInjectionPoint(7);
            v10[v8] = i5;
FuzzerInjectionPoint(8);
            v10[1073741823] = v10;
FuzzerInjectionPoint(9);
        })()) {
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return a1;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v14 = f0(f0(f0));
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(15);
f0(v14);