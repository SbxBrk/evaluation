
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f4() {
FuzzerInjectionPoint(5);
    const v6 = ~-663532.7850352083;
FuzzerInjectionPoint(6);
    const v12 = {

        g: v6,

        a: BigUint64Array,

        6: f0,

        65537: 127,

        n(a8, a9, a10, a11) {
FuzzerInjectionPoint(12);
            return f4;
FuzzerInjectionPoint(13);
        },

    };
FuzzerInjectionPoint(15);
    return f0;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f4();
FuzzerInjectionPoint(18);
f4();
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(20);
f4();