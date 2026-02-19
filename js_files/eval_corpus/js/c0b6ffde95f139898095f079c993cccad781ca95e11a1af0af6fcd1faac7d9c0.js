
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ("flags").constructor;
FuzzerInjectionPoint(2);
const v2 = new v1();
FuzzerInjectionPoint(3);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(4);
    let [v7,v8] = v2;
FuzzerInjectionPoint(5);
    return a4;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f3();
FuzzerInjectionPoint(8);
f3(v2, "flags", v1);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(10);
f3(v2, v2, v2);
FuzzerInjectionPoint(11);