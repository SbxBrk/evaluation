
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v10 = {

        m(a2, a3, a4) {
FuzzerInjectionPoint(4);
            const v5 = [];
FuzzerInjectionPoint(5);
            let v6 = undefined;
FuzzerInjectionPoint(6);
            for (const v8 in v5) {
FuzzerInjectionPoint(7);
                Array[v8];
FuzzerInjectionPoint(8);
            }
FuzzerInjectionPoint(9);
            v6 = Array;
FuzzerInjectionPoint(10);
        },

    };
FuzzerInjectionPoint(12);
    v10.m();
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