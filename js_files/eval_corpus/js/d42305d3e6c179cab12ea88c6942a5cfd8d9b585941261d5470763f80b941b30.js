
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    for (let i4 = 0, i5 = 2;

        i5;

        (() => {
FuzzerInjectionPoint(5);
            const v8 = i4 / i5;
FuzzerInjectionPoint(6);
            --i5 | v8;
FuzzerInjectionPoint(7);
            const v12 = new Int32Array();
FuzzerInjectionPoint(8);
            v12[8] = v12;
FuzzerInjectionPoint(9);
        })()) {
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return a2;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
const v16 = f1();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(16);
f1(v16);