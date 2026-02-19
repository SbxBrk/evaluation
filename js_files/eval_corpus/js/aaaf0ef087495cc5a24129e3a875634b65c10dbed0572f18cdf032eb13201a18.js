
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigInt64Array(3596);
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    for (let [i6, i7] = (() => {
FuzzerInjectionPoint(4);
            let v4 = 0;
FuzzerInjectionPoint(5);
            [,v4] = v2;
FuzzerInjectionPoint(6);
            return [v4, 10];
FuzzerInjectionPoint(7);
        })();

        Array(i7), i6;

        ) {
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return v2;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f3();
FuzzerInjectionPoint(14);
f3();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(16);
f3();