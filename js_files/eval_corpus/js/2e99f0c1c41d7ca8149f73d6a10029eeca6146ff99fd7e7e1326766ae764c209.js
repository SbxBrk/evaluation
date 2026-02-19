
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        ("p").codePointAt("p");
FuzzerInjectionPoint(4);
        try {
FuzzerInjectionPoint(5);
        const t0 = "p";
FuzzerInjectionPoint(6);
        t0();
FuzzerInjectionPoint(7);
        } catch (e) {}
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f1();
FuzzerInjectionPoint(10);
    f1();
FuzzerInjectionPoint(11);
    return f0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0.prototype.constructor();
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);