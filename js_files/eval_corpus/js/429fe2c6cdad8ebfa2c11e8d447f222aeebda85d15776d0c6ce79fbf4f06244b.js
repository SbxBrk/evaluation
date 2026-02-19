
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    for (let i4 = 0, i5 = 2;

        i5;

        (() => {
FuzzerInjectionPoint(5);
            const v9 = Math.asin(i4);
FuzzerInjectionPoint(6);
            --i5;
FuzzerInjectionPoint(7);
            const v12 = new Int32Array(i4);
FuzzerInjectionPoint(8);
            function f13(a14) {
FuzzerInjectionPoint(9);
                return v9;
FuzzerInjectionPoint(10);
            }
FuzzerInjectionPoint(11);
            v12[-1] = v12;
FuzzerInjectionPoint(12);
        })()) {
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return 2;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f1(f1);
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(19);
f1();