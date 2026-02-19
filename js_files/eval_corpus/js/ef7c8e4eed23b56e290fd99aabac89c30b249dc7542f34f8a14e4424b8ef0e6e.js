
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    for (let i4 = 0, i5 = 10;

        (() => {
FuzzerInjectionPoint(4);
            const v6 = i4 < i5;
FuzzerInjectionPoint(5);
            (-6) ** "0b";
FuzzerInjectionPoint(6);
            return v6;
FuzzerInjectionPoint(7);
        })();

        i4++, i5--) {
FuzzerInjectionPoint(9);
        i5++;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return a1;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(16);
f0();