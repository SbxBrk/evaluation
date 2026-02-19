
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = { 3: "64", 2898: F1, 11: F1 };
FuzzerInjectionPoint(5);
const v6 = new Date();
FuzzerInjectionPoint(6);
v6.setUTCMilliseconds(-4294967295);
FuzzerInjectionPoint(7);
const v9 = WeakMap.constructor;
FuzzerInjectionPoint(8);
try { v9(v6); } catch (e) {}
FuzzerInjectionPoint(9);
const v11 = { ...v3 };
FuzzerInjectionPoint(10);
Date();
FuzzerInjectionPoint(11);