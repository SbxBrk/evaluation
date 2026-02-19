
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-4096,6,977938630,35991,536870887];
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    try {
FuzzerInjectionPoint(4);
        f1(a2, a4, a3);
FuzzerInjectionPoint(5);
        const t3 = /9[\cA]/msg.constructor;
FuzzerInjectionPoint(6);
        t3.$_ = v0;
FuzzerInjectionPoint(7);
    } catch(e8) {
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return f1;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f1(v0, v0, f1);
FuzzerInjectionPoint(12);