
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    const v2 = [C0];
FuzzerInjectionPoint(5);
    const v6 = {

        __proto__: v2,

        valueOf() {
FuzzerInjectionPoint(8);
            Object.seal(v2);
FuzzerInjectionPoint(9);
            return f1;
FuzzerInjectionPoint(10);
        },

    };
FuzzerInjectionPoint(12);
    v6[0] = C0;
FuzzerInjectionPoint(13);
    v6.valueOf();
FuzzerInjectionPoint(14);
    return v6;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(19);
f1();