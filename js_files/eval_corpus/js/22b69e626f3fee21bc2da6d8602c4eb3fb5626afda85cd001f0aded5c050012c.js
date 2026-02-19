
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f1() {
FuzzerInjectionPoint(5);
    let v2 = -163530867;
FuzzerInjectionPoint(6);
    v2++;
FuzzerInjectionPoint(7);
    function f4(a5) {
FuzzerInjectionPoint(8);
        return f4;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f0();
FuzzerInjectionPoint(11);
    f4(v2);
FuzzerInjectionPoint(12);
    return f4;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);