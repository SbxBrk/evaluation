
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    for (let i4 = 0, i5 = 2;

        i5;

        (() => {
FuzzerInjectionPoint(5);
            const v9 = Math.acosh(i4);
FuzzerInjectionPoint(6);
            const t1 = Math.constructor;
FuzzerInjectionPoint(7);
            t1(1790, v9);
FuzzerInjectionPoint(8);
            --i5;
FuzzerInjectionPoint(9);
            const v15 = new Int32Array();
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
f1();
FuzzerInjectionPoint(16);
const v19 = f1(f1);
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(18);
f1(v19);