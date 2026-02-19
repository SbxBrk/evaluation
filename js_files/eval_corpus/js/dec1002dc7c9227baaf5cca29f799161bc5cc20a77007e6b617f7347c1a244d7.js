
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    for (let [i9, i10] = (() => {
FuzzerInjectionPoint(3);
            10 >>> 10;
FuzzerInjectionPoint(4);
            return [0, 10];
FuzzerInjectionPoint(5);
        })();

        ((i10 % i10) / 8) << 837;

        ) {
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return a5;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v18 = f2(8, f2, 8);
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(14);
f2(v18, 837, f2);