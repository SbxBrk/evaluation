
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v7 = {

        next() {
FuzzerInjectionPoint(4);
            return a1;
FuzzerInjectionPoint(5);
        },

        set a(a6) {
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    let v8;
FuzzerInjectionPoint(10);
    try { v8 = v7.next(); } catch (e) {}
FuzzerInjectionPoint(11);
    return v8;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0(f0, f0, f0);
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(16);
f0();