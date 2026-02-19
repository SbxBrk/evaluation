
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-9,268435441,-4294967295,536870887,2147483649,45780,26462,-4294967296];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    return {};
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v0[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(6);
const v7 = new Date();
FuzzerInjectionPoint(7);
function f8(a9, a10) {
FuzzerInjectionPoint(8);
    return WeakMap;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
v7.toString = f8;
FuzzerInjectionPoint(11);
const v11 = WeakMap.constructor;
FuzzerInjectionPoint(12);
try { v11(v0); } catch (e) {}
FuzzerInjectionPoint(13);
v11(v7);
FuzzerInjectionPoint(14);