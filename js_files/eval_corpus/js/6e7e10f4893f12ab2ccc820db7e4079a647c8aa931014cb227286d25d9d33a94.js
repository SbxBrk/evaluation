
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2,-1479902657,15,-198143972,13983,65536];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    const v8 = !Math.max(v0 >>> -663532.7850352083, -false);
FuzzerInjectionPoint(4);
    v8 << v8;
FuzzerInjectionPoint(5);
    return false;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f2();
FuzzerInjectionPoint(8);
f2();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(10);
f2();
FuzzerInjectionPoint(11);