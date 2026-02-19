
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v4 = 4294967297 >>> "function";
FuzzerInjectionPoint(3);
    const t1 = "function";
FuzzerInjectionPoint(4);
    t1.f = "function";
FuzzerInjectionPoint(5);
    try {
FuzzerInjectionPoint(6);
    const t0 = "function";
FuzzerInjectionPoint(7);
    t0("xvnXh", v4);
FuzzerInjectionPoint(8);
    } catch (e) {}
FuzzerInjectionPoint(9);
    let [,,v6] = "function";
FuzzerInjectionPoint(10);
    ("xvnXh")[3992];
FuzzerInjectionPoint(11);
    return 4294967297;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);