
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /(X(?:foo))/viy;
FuzzerInjectionPoint(2);
let v2 = -2043303870n;
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    let v4 = f3 instanceof f3;
FuzzerInjectionPoint(5);
    [v4,v2] = "async";
FuzzerInjectionPoint(6);
    v4 & v1;
FuzzerInjectionPoint(7);
    return v4;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f3();
FuzzerInjectionPoint(10);
f3();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(12);
f3();
FuzzerInjectionPoint(13);