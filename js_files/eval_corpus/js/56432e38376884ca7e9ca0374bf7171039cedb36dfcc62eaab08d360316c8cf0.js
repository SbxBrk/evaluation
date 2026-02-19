
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[14];
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    let v5 = ([4,-61572,9,1957989437,1073741824,128,-2]).pop();
FuzzerInjectionPoint(4);
    v5--;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f3.arguments = f3;
FuzzerInjectionPoint(7);
f3();
FuzzerInjectionPoint(8);
f3();
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(10);
f3();
FuzzerInjectionPoint(11);