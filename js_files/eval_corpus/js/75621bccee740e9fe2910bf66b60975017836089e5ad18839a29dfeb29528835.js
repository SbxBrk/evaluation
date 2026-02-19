
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    for (let i5 = 0, i6 = 10;

        i6;

        (() => {
FuzzerInjectionPoint(5);
            const v9 = i6--;
FuzzerInjectionPoint(6);
            if (i6) {
FuzzerInjectionPoint(7);
                i5 <= Float32Array;
FuzzerInjectionPoint(8);
                new Int16Array(v9, a2, v9);
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
            const v14 = new Int32Array(i6, v9, i5);
FuzzerInjectionPoint(11);
            v14[1867] = v14;
FuzzerInjectionPoint(12);
        })()) {
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return a2;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f1(Float32Array);
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(19);
f1();