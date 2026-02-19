
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 536870912;
FuzzerInjectionPoint(2);
v0++;
FuzzerInjectionPoint(3);
function f3(a4) {
FuzzerInjectionPoint(4);
    "" + v0;
FuzzerInjectionPoint(5);
    return v0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v6 = f3();
FuzzerInjectionPoint(8);
f3(v6);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(10);
f3(v6);
FuzzerInjectionPoint(11);