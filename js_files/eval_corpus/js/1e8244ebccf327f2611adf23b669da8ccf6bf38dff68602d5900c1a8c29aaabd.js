
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigInt64Array(1073741824);
FuzzerInjectionPoint(2);
const v3 = [-9,268435441,-4294967295,536870887,2147483649,45780,26462,-4294967296];
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    for (const v5 in v2) {
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    return f4;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
v3[Symbol.toPrimitive] = f4;
FuzzerInjectionPoint(9);
const v9 = WeakMap.constructor;
FuzzerInjectionPoint(10);
try { v9(v3); } catch (e) {}
FuzzerInjectionPoint(11);