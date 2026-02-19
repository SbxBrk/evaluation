
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = !/(x)(x)(x)\3*1[^123](a)NXXQy(ab|cde)7[\ca]?/musgy;
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    --v1;
FuzzerInjectionPoint(4);
    ++v1;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f2();
FuzzerInjectionPoint(7);
f2();
FuzzerInjectionPoint(8);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(9);
f2();
FuzzerInjectionPoint(10);