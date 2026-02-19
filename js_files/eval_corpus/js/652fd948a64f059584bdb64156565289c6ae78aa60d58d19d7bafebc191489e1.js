
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(5);
        const v3 = [1073741825,9007199254740990,11265,60010,-57160,1000,3,0];
FuzzerInjectionPoint(6);
        try { v3.forEach(C0); } catch (e) {}
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(12);
f1();