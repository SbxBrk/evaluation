
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    for (let i4 = 0, i5 = 10;

        i5;

        (() => {
FuzzerInjectionPoint(5);
            const v8 = i5 % i5;
FuzzerInjectionPoint(6);
            --i5 | v8;
FuzzerInjectionPoint(7);
            const v12 = new Int32Array();
FuzzerInjectionPoint(8);
            v12[1073741823] = v12;
FuzzerInjectionPoint(9);
        })()) {
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return f0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v15 = f0(f0);
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(16);
f0(v15);