
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(5);
    for (let [i9, i10] = (() => {
FuzzerInjectionPoint(6);
            class C7 extends f0 {

            }
FuzzerInjectionPoint(8);
            return [-2147483649, 0];
FuzzerInjectionPoint(9);
        })();

        i10 % i10;

        ) {
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return a3;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f2(f2(), f0, f2);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(17);
f2();