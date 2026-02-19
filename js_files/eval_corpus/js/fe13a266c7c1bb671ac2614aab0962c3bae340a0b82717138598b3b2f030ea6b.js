
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2() {
FuzzerInjectionPoint(5);
    return F0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v3 = f2.arguments;
FuzzerInjectionPoint(8);
const v4 = [-2147483647,8,5,7,7977,888851916,-2021356952,64];
FuzzerInjectionPoint(9);
function f5() {
FuzzerInjectionPoint(10);
    [f5,v4,v4,F0,v3];
FuzzerInjectionPoint(11);
    return v3;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f5();
FuzzerInjectionPoint(14);
f5();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(16);
f5();
FuzzerInjectionPoint(17);