
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = C0[0];
FuzzerInjectionPoint(4);
const v2 = {};
FuzzerInjectionPoint(5);
function f3() {
FuzzerInjectionPoint(6);
    function f4(a5) {
FuzzerInjectionPoint(7);
        v2 != a5;
FuzzerInjectionPoint(8);
        return C0;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    let v7;
FuzzerInjectionPoint(11);
    try { v7 = f4(v1); } catch (e) {}
FuzzerInjectionPoint(12);
    return v7;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f3();
FuzzerInjectionPoint(15);
f3();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(17);
f3();