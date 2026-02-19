
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 3.0;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    let v3 = 0.5107028203302029;
FuzzerInjectionPoint(5);
    v3++;
FuzzerInjectionPoint(6);
    return v3 >>> Math.max(v3 >>> v3, -v0);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f2();
FuzzerInjectionPoint(9);
f2();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);