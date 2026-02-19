
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [536870912,4];
FuzzerInjectionPoint(3);
    for (let i4 = 0, i5 = 10;

        (() => {
FuzzerInjectionPoint(5);
            i5 << i5;
FuzzerInjectionPoint(6);
            i5 % i5;
FuzzerInjectionPoint(7);
            const v8 = i4 !== i4;
FuzzerInjectionPoint(8);
            v8 && v8;
FuzzerInjectionPoint(9);
            return i4;
FuzzerInjectionPoint(10);
        })();

        ) {
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return v1[7];
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(18);
f0();