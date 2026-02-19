
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    for (let [i7, i8] = (() => {
FuzzerInjectionPoint(3);
            let v5 = 10;
FuzzerInjectionPoint(4);
            v5++;
FuzzerInjectionPoint(5);
            return [0, v5];
FuzzerInjectionPoint(6);
        })();

        i7--, (i8 % a3) / i7;

        ) {
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return f0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v16 = f0();
FuzzerInjectionPoint(13);
const v17 = f0(v16, f0, v16);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(15);
f0(v16, v17, v17);