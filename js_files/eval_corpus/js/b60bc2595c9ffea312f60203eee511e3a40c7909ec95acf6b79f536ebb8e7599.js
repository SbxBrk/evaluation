
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [6.1263446720506956,-959.7779102570014,-797791.3338856027,2.0,0.8739948318279647,-812.4268816574852,-5.0,-5.0];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    const v5 = new Array(103 - 103);
FuzzerInjectionPoint(4);
    v5[103] = v0;
FuzzerInjectionPoint(5);
    return v5;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1();
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);