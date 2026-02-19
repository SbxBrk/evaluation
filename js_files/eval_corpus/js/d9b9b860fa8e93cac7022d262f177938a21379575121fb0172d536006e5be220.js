
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(3);
        if (!(BigUint64Array === f0)) {
FuzzerInjectionPoint(4);
            for (let [i7, i8] = (() => {
FuzzerInjectionPoint(5);
                    -0;
FuzzerInjectionPoint(6);
                    return [0, 10];
FuzzerInjectionPoint(7);
                })();

                i8;

                i8--) {
FuzzerInjectionPoint(10);
            }
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return f0;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(18);
f0();