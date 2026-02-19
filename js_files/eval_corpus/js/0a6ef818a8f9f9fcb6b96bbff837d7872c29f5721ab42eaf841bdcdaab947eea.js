
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v6 = 4294967297 >>> "xvnXh";
FuzzerInjectionPoint(3);
    const t1 = "xvnXh";
FuzzerInjectionPoint(4);
    t1.f = "function";
FuzzerInjectionPoint(5);
    try {
FuzzerInjectionPoint(6);
    const t0 = "function";
FuzzerInjectionPoint(7);
    t0("xvnXh", v6);
FuzzerInjectionPoint(8);
    } catch (e) {}
FuzzerInjectionPoint(9);
    return "xvnXh";
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
class C8 {

    constructor(a10, a11) {
FuzzerInjectionPoint(13);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(14);
        f0();
FuzzerInjectionPoint(15);
    }

}
FuzzerInjectionPoint(17);
new C8();
FuzzerInjectionPoint(18);
new C8();