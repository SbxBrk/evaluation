
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return "X5Y";
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f3() {
FuzzerInjectionPoint(5);
    let v4 = f1 instanceof BigUint64Array;
FuzzerInjectionPoint(6);
    v4 **= v4;
FuzzerInjectionPoint(7);
    const v7 = {

        b: v4,

        ["X5Y"](a6) {
FuzzerInjectionPoint(10);
        },

    };
FuzzerInjectionPoint(12);
    const t11 = {};
FuzzerInjectionPoint(13);
    t11.b = v4;
FuzzerInjectionPoint(14);
    return f1;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f3();
FuzzerInjectionPoint(17);
f3();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(19);
f3();