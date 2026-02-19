
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    694 == ([4,-61572,9,1957989437,1073741824,128,-2]).at();
FuzzerInjectionPoint(3);
    return f1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f1();
FuzzerInjectionPoint(6);
f1();
FuzzerInjectionPoint(7);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);