
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    constructor(a3, a4) {
FuzzerInjectionPoint(3);
        try {
FuzzerInjectionPoint(4);
        } catch(e5) {
FuzzerInjectionPoint(5);
            class C6 {

            }
FuzzerInjectionPoint(7);
            var e = C6;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
try {
FuzzerInjectionPoint(12);
const t0 = 233;
FuzzerInjectionPoint(13);
t0(C1, 233);
FuzzerInjectionPoint(14);
} catch (e) {}
FuzzerInjectionPoint(15);
function f9() {
FuzzerInjectionPoint(16);
    try { DataView.call(f9, DataView, DataView, DataView, f9); } catch (e) {}
FuzzerInjectionPoint(17);
    return f9;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f9();
FuzzerInjectionPoint(20);
f9();
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f9);
FuzzerInjectionPoint(22);
f9();