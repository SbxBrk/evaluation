
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    function f3(a4) {
FuzzerInjectionPoint(3);
        a4 / a4;
FuzzerInjectionPoint(4);
        return -163530867;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    f3.arguments;
FuzzerInjectionPoint(7);
    try {
FuzzerInjectionPoint(8);
    const t0 = 2371;
FuzzerInjectionPoint(9);
    t0();
FuzzerInjectionPoint(10);
    } catch (e) {}
FuzzerInjectionPoint(11);
    f3(-163530867);
FuzzerInjectionPoint(12);
    return f1;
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