
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(3);
        Symbol["p" + v2] = v2;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    ([4,-61572,9,1957989437,1073741824,128,-2])[Symbol.asyncIterator];
FuzzerInjectionPoint(6);
    return f1;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f1());
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);