
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        for (let [i5, i6] = (() => {
FuzzerInjectionPoint(4);
                let v3 = -9007199254740990;
FuzzerInjectionPoint(5);
                v3--;
FuzzerInjectionPoint(6);
                return [0, v3];
FuzzerInjectionPoint(7);
            })();

            (() => {
FuzzerInjectionPoint(9);
                const v8 = Math.cosh(i5);
FuzzerInjectionPoint(10);
                const t1 = (-1904064193).constructor;
FuzzerInjectionPoint(11);
                new t1(-1904064193, v8);
FuzzerInjectionPoint(12);
                return i5;
FuzzerInjectionPoint(13);
            })();

            ) {
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
        return f1;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    const v16 = f1();
FuzzerInjectionPoint(19);
    %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(20);
    return v16;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f0();
FuzzerInjectionPoint(23);
f0();
FuzzerInjectionPoint(24);
f0();