
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
const v3 = Array();
FuzzerInjectionPoint(4);
function f4() {
FuzzerInjectionPoint(5);
    try { v3(); } catch (e) {}
FuzzerInjectionPoint(6);
    ("race").codePointAt(f4);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f4();
FuzzerInjectionPoint(9);
f4();
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(11);
f4();