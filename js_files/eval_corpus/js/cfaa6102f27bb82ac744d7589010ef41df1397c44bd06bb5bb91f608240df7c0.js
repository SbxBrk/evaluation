
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    for (let [i6, i7] = (() => {
FuzzerInjectionPoint(3);
            let v3 = 0;
FuzzerInjectionPoint(4);
            v3--;
FuzzerInjectionPoint(5);
            return [v3, v3 >>> v3];
FuzzerInjectionPoint(6);
        })();

        i6 < i7;

        i6++) {
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return a2;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v14 = f0();
FuzzerInjectionPoint(13);
f0(v14, v14);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(15);
f0();