
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    for (let i4 = 0, i5 = 10;

        i4 != i5;

        (() => {
FuzzerInjectionPoint(5);
            i5--;
FuzzerInjectionPoint(6);
            const v11 = new Int32Array();
FuzzerInjectionPoint(7);
            v11[1867] = v11;
FuzzerInjectionPoint(8);
        })()) {
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return f0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0(f0());
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(14);
f0();