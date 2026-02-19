
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [-5.0];
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
    for (let [i8, i9] = (() => {
FuzzerInjectionPoint(4);
            0 - 0;
FuzzerInjectionPoint(5);
            return [0, 10];
FuzzerInjectionPoint(6);
        })();

        (() => {
FuzzerInjectionPoint(8);
            const v10 = i8 !== i9;
FuzzerInjectionPoint(9);
            for (const v11 in v2) {
FuzzerInjectionPoint(10);
                ("values")[256];
FuzzerInjectionPoint(11);
            }
FuzzerInjectionPoint(12);
            return v10;
FuzzerInjectionPoint(13);
        })();

        i8++, i9--) {
FuzzerInjectionPoint(15);
        i9++;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    return "values";
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f3();
FuzzerInjectionPoint(20);
f3();
FuzzerInjectionPoint(21);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(22);
f3();