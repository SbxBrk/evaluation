
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Int16Array[6] = "d";
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    const v3 = Int16Array[6];
FuzzerInjectionPoint(4);
    function f4() {
FuzzerInjectionPoint(5);
        return v3;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v5 = v3 === v3;
FuzzerInjectionPoint(8);
    e = v3;
FuzzerInjectionPoint(9);
    return v5;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(14);
f2();
FuzzerInjectionPoint(15);