
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = "BT";
FuzzerInjectionPoint(2);
class C2 {

    set a(a4) {
FuzzerInjectionPoint(4);
        v0 = 1.7976931348623157e+308;
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
function f5() {
FuzzerInjectionPoint(8);
    if (v0) {
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return v0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f5();
FuzzerInjectionPoint(13);
f5();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(15);
f5();