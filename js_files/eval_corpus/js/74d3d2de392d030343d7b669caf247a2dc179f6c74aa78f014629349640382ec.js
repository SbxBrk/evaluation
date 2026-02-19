
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    for (let i4 = 0, i5 = 2;

        i5;

        (() => {
FuzzerInjectionPoint(5);
            const v9 = Math.tan(i4);
FuzzerInjectionPoint(6);
            const t1 = (1790).constructor;
FuzzerInjectionPoint(7);
            new t1(1790, v9);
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
    return f1;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v18 = f1(2);
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(18);
f1(v18);