
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 3.0;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    return -663532.7850352083 >>> Math.max(-663532.7850352083 >>> -663532.7850352083, -v0);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f2();
FuzzerInjectionPoint(7);
f2();
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(9);
f2();
FuzzerInjectionPoint(10);