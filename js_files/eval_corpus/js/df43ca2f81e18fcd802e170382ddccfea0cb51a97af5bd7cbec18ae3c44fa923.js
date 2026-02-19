
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 4096;
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    for (let [i8, i9] = (() => {
FuzzerInjectionPoint(4);
            4294967296 <= 4294967296;
FuzzerInjectionPoint(5);
            return [0, 4294967296];
FuzzerInjectionPoint(6);
        })();

        (() => {
FuzzerInjectionPoint(8);
            const v10 = i9 % i8;
FuzzerInjectionPoint(9);
            v0 -= v10;
FuzzerInjectionPoint(10);
            return v10;
FuzzerInjectionPoint(11);
        })();

        ) {
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return a3;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v15 = f1();
FuzzerInjectionPoint(17);
f1(v15, v15, v15);
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(19);
f1(v15, v15, v15);