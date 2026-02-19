
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    for (let i4 = 0, i5 = 2;

        i5;

        (() => {
FuzzerInjectionPoint(5);
            const v9 = Math.log1p(i4);
FuzzerInjectionPoint(6);
            --i5;
FuzzerInjectionPoint(7);
            Math[v9] <<= 1790;
FuzzerInjectionPoint(8);
            const v13 = new Int32Array();
FuzzerInjectionPoint(9);
            v13[8] = v13;
FuzzerInjectionPoint(10);
        })()) {
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return a2;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(17);
f1(f1);