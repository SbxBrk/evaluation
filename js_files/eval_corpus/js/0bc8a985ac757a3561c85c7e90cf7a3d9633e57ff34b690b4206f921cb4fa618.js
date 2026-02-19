
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    Math.abs(-5.918996314904348);
FuzzerInjectionPoint(4);
    !-5.918996314904348 & -4294967297;
FuzzerInjectionPoint(5);
    return -4294967297;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f0();
FuzzerInjectionPoint(8);
f0();
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);