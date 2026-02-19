
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [536870912,4];
FuzzerInjectionPoint(3);
    try { v1.reduce(); } catch (e) {}
FuzzerInjectionPoint(4);
    for (let i5 = 0, i6 = 10;

        (() => {
FuzzerInjectionPoint(6);
            const v7 = i6 + i6;
FuzzerInjectionPoint(7);
            v7 >> v7;
FuzzerInjectionPoint(8);
            return i5;
FuzzerInjectionPoint(9);
        })();

        ) {
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return v1;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(17);
f0();