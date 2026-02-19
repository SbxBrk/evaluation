
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v4 = Array();
FuzzerInjectionPoint(3);
    ({ __proto__: v4 }).concat(v4, f0);
FuzzerInjectionPoint(4);
    return Array;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
class C9 {

    get d() {
FuzzerInjectionPoint(8);
        try {
FuzzerInjectionPoint(9);
        } catch(e11) {
FuzzerInjectionPoint(10);
            function f12(a13) {
FuzzerInjectionPoint(11);
                return this;
FuzzerInjectionPoint(12);
            }
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
    }

}
FuzzerInjectionPoint(16);
f0(C9, f0);

f0();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(19);
f0(Int16Array, C9);