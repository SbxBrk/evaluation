
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 4096;
FuzzerInjectionPoint(2);
v0++;
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    ([4,-61572,9,1957989437,1073741824,128,-2]).entries.call(v0);
FuzzerInjectionPoint(5);
    return f2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f2();
FuzzerInjectionPoint(8);
f2();
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(10);
f2();
FuzzerInjectionPoint(11);