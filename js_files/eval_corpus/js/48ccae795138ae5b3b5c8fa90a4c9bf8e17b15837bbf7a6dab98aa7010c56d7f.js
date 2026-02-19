
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function F1(a3, a4) {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    F1(F1, F1);
FuzzerInjectionPoint(6);
    return f0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
Int8Array[Symbol.toPrimitive] = f0;
FuzzerInjectionPoint(9);
const v9 = new Int8Array();
FuzzerInjectionPoint(10);
try { v9.copyWithin(Int8Array); } catch (e) {}
FuzzerInjectionPoint(11);