
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    for (let i4 = 0, i5 = 2;

        i5;

        (() => {
FuzzerInjectionPoint(5);
            const v9 = Math.log2(i4);
FuzzerInjectionPoint(6);
            const t1 = (268435456).constructor;
FuzzerInjectionPoint(7);
            new t1(268435456, v9);
FuzzerInjectionPoint(8);
            --i5;
FuzzerInjectionPoint(9);
            const v15 = new Int32Array(2);
FuzzerInjectionPoint(10);
            v15[8] = v15;
FuzzerInjectionPoint(11);
        })()) {
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return a2;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f1(f1);
FuzzerInjectionPoint(16);
f1(f1);
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(18);
f1();