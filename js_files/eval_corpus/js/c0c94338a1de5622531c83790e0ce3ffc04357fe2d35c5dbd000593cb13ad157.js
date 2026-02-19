
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v1 = /W/dsgi;
FuzzerInjectionPoint(5);
const v3 = /ab\b\d\bcd/mvsgi.flags;
FuzzerInjectionPoint(6);
const v5 = ({ __proto__: v1 }).constructor;
FuzzerInjectionPoint(7);
try { v5(f0, v3); } catch (e) {}
FuzzerInjectionPoint(8);