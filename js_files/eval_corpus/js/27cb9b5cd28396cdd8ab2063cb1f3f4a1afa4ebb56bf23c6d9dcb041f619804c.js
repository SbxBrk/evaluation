
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    [15591];

    3 = NaN;

}
FuzzerInjectionPoint(5);
function f3() {
FuzzerInjectionPoint(6);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(7);
        new C2();
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return f3;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f3();
FuzzerInjectionPoint(12);
const v7 = f3();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(14);
v7();