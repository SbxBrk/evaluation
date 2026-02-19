
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return {};
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v5 = ([-865879.4747004735]).fill.call(4294967296);
FuzzerInjectionPoint(5);
v5[Symbol.toPrimitive] = f0;
FuzzerInjectionPoint(6);
try { v5.toFixed(v5); } catch (e) {}
FuzzerInjectionPoint(7);