
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = Array();
FuzzerInjectionPoint(3);
    const v5 = {

        set e(a4) {
FuzzerInjectionPoint(5);
        },

        __proto__: v2,

    };
FuzzerInjectionPoint(8);
    v5.forEach(Array);
FuzzerInjectionPoint(9);
    v5.pop();
FuzzerInjectionPoint(10);
    return f0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(15);
f0();