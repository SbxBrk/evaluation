
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = new F0();
FuzzerInjectionPoint(5);
const v5 = new Int8Array(461);
FuzzerInjectionPoint(6);
const v6 = v5.join(v2);
FuzzerInjectionPoint(7);
function f7() {
FuzzerInjectionPoint(8);
    return v6;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v8 = f7.constructor;
FuzzerInjectionPoint(11);
try { v8(v6); } catch (e) {}
FuzzerInjectionPoint(12);