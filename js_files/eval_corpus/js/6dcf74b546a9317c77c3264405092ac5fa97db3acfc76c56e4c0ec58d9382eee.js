
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    for (let [i5, i6] = (() => {
FuzzerInjectionPoint(3);
            let v3 = 10;
FuzzerInjectionPoint(4);
            v3--;
FuzzerInjectionPoint(5);
            return [0, v3];
FuzzerInjectionPoint(6);
        })();

        (() => {
FuzzerInjectionPoint(8);
            const v7 = i5 !== i6;
FuzzerInjectionPoint(9);
            v7 || v7;
FuzzerInjectionPoint(10);
            return v7;
FuzzerInjectionPoint(11);
        })();

        i5++) {
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return a1;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0(f0(f0));
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(18);
f0();