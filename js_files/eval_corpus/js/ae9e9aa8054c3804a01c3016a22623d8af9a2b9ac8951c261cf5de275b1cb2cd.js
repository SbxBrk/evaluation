
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = new F0();
FuzzerInjectionPoint(5);
class C3 {

}
FuzzerInjectionPoint(7);
const v4 = new C3();
FuzzerInjectionPoint(8);
function f5(a6, a7) {
FuzzerInjectionPoint(9);
    const v8 = a6?.constructor;
FuzzerInjectionPoint(10);
    const v11 = {

        get e() {
FuzzerInjectionPoint(12);
            [a7];
FuzzerInjectionPoint(13);
            return v8;
FuzzerInjectionPoint(14);
        },

    };
FuzzerInjectionPoint(16);
    return v11;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f5(v4);
FuzzerInjectionPoint(19);
f5(v2);
FuzzerInjectionPoint(20);
f5(C3);
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(22);
f5();