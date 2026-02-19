
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 0.6605149937330983;
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    v0++;
FuzzerInjectionPoint(4);
    let v4;
FuzzerInjectionPoint(5);
    try { v4 = Array(v0); } catch (e) {}
FuzzerInjectionPoint(6);
    return v4;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f2();
FuzzerInjectionPoint(9);
f2();
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);