
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /(?<=)/udsy;
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(4);
        const v4 = ("unshift").constructor;
FuzzerInjectionPoint(5);
        const v5 = v4.__lookupSetter__;
FuzzerInjectionPoint(6);
        try { v5(v5, f1, v5, v5, f1); } catch (e) {}
FuzzerInjectionPoint(7);
        v4.fromCharCode(v0);
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return v0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);