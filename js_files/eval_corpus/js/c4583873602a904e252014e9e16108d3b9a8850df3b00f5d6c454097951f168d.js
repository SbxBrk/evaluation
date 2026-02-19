
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    for (let i3 = 15, i4 = 10;

        (() => {
FuzzerInjectionPoint(4);
            const v5 = i4 % i4;
FuzzerInjectionPoint(5);
            i3 !== i3;
FuzzerInjectionPoint(6);
            return v5;
FuzzerInjectionPoint(7);
        })();

        ) {
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return f1;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(15);
f1();