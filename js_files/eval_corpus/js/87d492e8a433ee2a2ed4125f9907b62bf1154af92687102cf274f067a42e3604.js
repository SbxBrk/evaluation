
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [536870912,4];
FuzzerInjectionPoint(3);
    v1.unshift(f0, v1, v1);
FuzzerInjectionPoint(4);
    const v3 = v1[1];
FuzzerInjectionPoint(5);
    v3 <= v1;
FuzzerInjectionPoint(6);
    const v10 = {

        m(a6, a7, a8) {
FuzzerInjectionPoint(8);
            v3 ?? a7;
FuzzerInjectionPoint(9);
            return v3;
FuzzerInjectionPoint(10);
        },

    };
FuzzerInjectionPoint(12);
    return f0;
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