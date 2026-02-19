
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = [862433184,193459004,536870887,9223372036854775807,-9223372036854775808,1787355887,-4294967295,41103,-2147483648];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    v0 + 4;
FuzzerInjectionPoint(4);
    4 % v0;
FuzzerInjectionPoint(5);
    v0--;
FuzzerInjectionPoint(6);
    return arguments;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);