
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    let v5 = ~Math.log2();
FuzzerInjectionPoint(5);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(6);
        C0.d &= v5 += 4294967296;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return v5;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f2();
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(13);
f2();