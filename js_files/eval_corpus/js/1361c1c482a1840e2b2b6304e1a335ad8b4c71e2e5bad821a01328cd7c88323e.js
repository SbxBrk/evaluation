
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let [i4, i5] = (() => {
FuzzerInjectionPoint(3);
            let v2 = -13;
FuzzerInjectionPoint(4);
            v2--;
FuzzerInjectionPoint(5);
            return [0, v2];
FuzzerInjectionPoint(6);
        })();

        (() => {
FuzzerInjectionPoint(8);
            const v7 = Math.sign(i5);
FuzzerInjectionPoint(9);
            v7 >>> v7;
FuzzerInjectionPoint(10);
            return i4;
FuzzerInjectionPoint(11);
        })();

        ) {
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return f0;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(19);
f0();