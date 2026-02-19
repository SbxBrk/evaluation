
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F21() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v23 = F21.propertyIsEnumerable;
FuzzerInjectionPoint(5);
try { v23(255, NaN); } catch (e) {}
FuzzerInjectionPoint(6);
delete Uint16Array[gc];
FuzzerInjectionPoint(7);