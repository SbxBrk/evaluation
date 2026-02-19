
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    JSON.toJSON = "undefined";
FuzzerInjectionPoint(3);
    return JSON.stringify(JSON, "undefined", "boolean");
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
WeakMap.toString = f1;
FuzzerInjectionPoint(6);
const v8 = new WeakMap();
FuzzerInjectionPoint(7);
const v9 = v8.constructor;
FuzzerInjectionPoint(8);
const v11 = WeakSet.constructor;
FuzzerInjectionPoint(9);
try { v11(v9); } catch (e) {}
FuzzerInjectionPoint(10);