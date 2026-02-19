
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
let v2 = 5;
FuzzerInjectionPoint(4);
function f3() {
FuzzerInjectionPoint(5);
    const v4 = {};
FuzzerInjectionPoint(6);
    try { v4(); } catch (e) {}
FuzzerInjectionPoint(7);
    v2 = undefined >>> undefined;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f3(-128, C1);
FuzzerInjectionPoint(10);
f3();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(12);
f3();