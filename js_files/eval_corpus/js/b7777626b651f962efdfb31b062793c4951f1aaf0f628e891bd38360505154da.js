
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    delete v2.length;
FuzzerInjectionPoint(4);
    -1253387612 >> -1253387612;
FuzzerInjectionPoint(5);
    Math.abs(5);
FuzzerInjectionPoint(6);
    v2[2275];
FuzzerInjectionPoint(7);
    return 2275;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);