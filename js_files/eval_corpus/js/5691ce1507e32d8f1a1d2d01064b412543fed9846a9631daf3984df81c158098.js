
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v5 = {

        valueOf(a2) {
FuzzerInjectionPoint(4);
            for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(5);
                try { a2.match(...v3); } catch (e) {}
FuzzerInjectionPoint(6);
            }
FuzzerInjectionPoint(7);
            return f0;
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
    v5.valueOf();
FuzzerInjectionPoint(11);
    return f0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(16);
f0();