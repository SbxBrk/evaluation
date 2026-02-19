
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let [i4, i5] = (() => {
FuzzerInjectionPoint(3);
            let v2 = 10;
FuzzerInjectionPoint(4);
            v2--;
FuzzerInjectionPoint(5);
            return [0, v2];
FuzzerInjectionPoint(6);
        })();

        (() => {
FuzzerInjectionPoint(8);
            const v7 = Math.log(i4);
FuzzerInjectionPoint(9);
            const t1 = (1790).constructor;
FuzzerInjectionPoint(10);
            new t1(1790, v7);
FuzzerInjectionPoint(11);
            return i4;
FuzzerInjectionPoint(12);
        })();

        ) {
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return f0;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v15 = f0();
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(20);
v15();