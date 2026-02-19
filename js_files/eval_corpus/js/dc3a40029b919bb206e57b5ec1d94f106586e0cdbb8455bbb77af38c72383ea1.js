
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    for (let i4 = 0, i5 = 2;

        i5;

        (() => {
FuzzerInjectionPoint(5);
            let v9;
FuzzerInjectionPoint(6);
            try { v9 = Math.cosh(i5); } catch (e) {}
FuzzerInjectionPoint(7);
            v9 % v9;
FuzzerInjectionPoint(8);
            --i5;
FuzzerInjectionPoint(9);
            const v13 = new Int32Array(i5, 2, a2);
FuzzerInjectionPoint(10);
            v13[-1] = v13;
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
f1();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(18);
f1(2);