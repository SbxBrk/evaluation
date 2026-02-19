
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    let v3 = 0;
FuzzerInjectionPoint(5);
    const v4 = C0 & v3;
FuzzerInjectionPoint(6);
    v3 | C0;
FuzzerInjectionPoint(7);
    Math.sqrt(v4);
FuzzerInjectionPoint(8);
    v3--;
FuzzerInjectionPoint(9);
    return C0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(14);
f1();