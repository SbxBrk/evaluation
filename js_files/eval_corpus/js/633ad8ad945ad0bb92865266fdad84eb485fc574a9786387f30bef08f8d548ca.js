
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    for (let [i4, i5] = (() => {
FuzzerInjectionPoint(3);
            -65536 >>> -65536;
FuzzerInjectionPoint(4);
            return [-65536, a1];
FuzzerInjectionPoint(5);
        })();

        i5 >>> i4;

        ) {
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
const v12 = f0();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(14);
f0(v12);