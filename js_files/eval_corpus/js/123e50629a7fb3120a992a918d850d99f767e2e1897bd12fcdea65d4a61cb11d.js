
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 1000000000000.0;
FuzzerInjectionPoint(2);
const v2 = v1--;
FuzzerInjectionPoint(3);
function f4(a5) {
FuzzerInjectionPoint(4);
    -1000000.0 + ("9223372036854775807" + v1);
FuzzerInjectionPoint(5);
    return v2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f4(v1);
FuzzerInjectionPoint(8);
f4("9223372036854775807");
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(10);
f4(f4);
FuzzerInjectionPoint(11);