
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v1 = -163530867;
FuzzerInjectionPoint(3);
    v1--;
FuzzerInjectionPoint(4);
    function f4(a5) {
FuzzerInjectionPoint(5);
        return { a: -4294967295, a: v1 };
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const t6 = f4.constructor;
FuzzerInjectionPoint(8);
    t6();
FuzzerInjectionPoint(9);
    f4();
FuzzerInjectionPoint(10);
    return v1;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);