
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [917210.9209400681,1.0778055629541488,-173583.58283557324];
FuzzerInjectionPoint(2);
const v3 = new Int8Array(461);
FuzzerInjectionPoint(3);
const v4 = v3.join(v0);
FuzzerInjectionPoint(4);
function f5() {
FuzzerInjectionPoint(5);
    return v0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v6 = f5.constructor;
FuzzerInjectionPoint(8);
try { v6(v4); } catch (e) {}
FuzzerInjectionPoint(9);