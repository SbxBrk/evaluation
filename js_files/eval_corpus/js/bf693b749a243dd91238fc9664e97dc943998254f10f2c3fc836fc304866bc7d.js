
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2) {
FuzzerInjectionPoint(3);
        for (let i5 = 0, i6 = 10;

            (() => {
FuzzerInjectionPoint(5);
                new SharedArrayBuffer(i6);
FuzzerInjectionPoint(6);
                let v9 = i6 % i6;
FuzzerInjectionPoint(7);
                v9--;
FuzzerInjectionPoint(8);
                return i5;
FuzzerInjectionPoint(9);
            })();

            ) {
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        return f1;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    f1();
FuzzerInjectionPoint(15);
    %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(16);
    return f0;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f0.apply();
FuzzerInjectionPoint(19);
f0();
FuzzerInjectionPoint(20);
f0();