
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    a1 ?? a1;
FuzzerInjectionPoint(3);
    a2 ?? a2;
FuzzerInjectionPoint(4);
    for (let [i9, i10] = (() => {
FuzzerInjectionPoint(5);
            0 >> 0;
FuzzerInjectionPoint(6);
            return [15, 0];
FuzzerInjectionPoint(7);
        })();

        (() => {
FuzzerInjectionPoint(9);
            const v11 = i10 % i10;
FuzzerInjectionPoint(10);
            const v12 = i9 !== i9;
FuzzerInjectionPoint(11);
            v12 && v12;
FuzzerInjectionPoint(12);
            return v11;
FuzzerInjectionPoint(13);
        })();

        ) {
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    Set.g = Set;
FuzzerInjectionPoint(17);
    return f0;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v19 = f0();
FuzzerInjectionPoint(20);
f0(v19, v19, v19);
FuzzerInjectionPoint(21);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(22);
f0();