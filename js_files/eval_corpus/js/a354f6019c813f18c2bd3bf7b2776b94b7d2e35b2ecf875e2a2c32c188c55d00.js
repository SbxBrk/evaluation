
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = undefined;
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(4);
        v2++;
FuzzerInjectionPoint(5);
        v0 = v2;
FuzzerInjectionPoint(6);
        try {
FuzzerInjectionPoint(7);
        const t0 = "c";
FuzzerInjectionPoint(8);
        t0();
FuzzerInjectionPoint(9);
        } catch (e) {}
FuzzerInjectionPoint(10);
        const t9 = {};
FuzzerInjectionPoint(11);
        t9.c = v2;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return v0;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(18);
f1();
FuzzerInjectionPoint(19);