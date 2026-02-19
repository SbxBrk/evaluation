
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [536870912,4];
FuzzerInjectionPoint(3);
    for (let [i7, i8] = (() => {
FuzzerInjectionPoint(4);
            function f3(a4) {
FuzzerInjectionPoint(5);
                return v1;
FuzzerInjectionPoint(6);
            }
FuzzerInjectionPoint(7);
            f3(v1);
FuzzerInjectionPoint(8);
            return [0, 10];
FuzzerInjectionPoint(9);
        })();

        i7;

        ) {
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    v1.keys();
FuzzerInjectionPoint(14);
    return v1;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0.apply();
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(19);
f0();