
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    v2.pop();
FuzzerInjectionPoint(4);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(5);
        Int32Array.e = v2;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return Int32Array;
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