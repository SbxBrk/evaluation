
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return a2;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f4() {
FuzzerInjectionPoint(5);
    const v5 = -f0;
FuzzerInjectionPoint(6);
    const v6 = v5 >>> v5;
FuzzerInjectionPoint(7);
    function f8() {
FuzzerInjectionPoint(8);
        return v6;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    ("function").lastIndexOf(Math, v5);
FuzzerInjectionPoint(11);
    return Math.min(v6);
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f4();
FuzzerInjectionPoint(14);
f4();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(16);
f4();
FuzzerInjectionPoint(17);