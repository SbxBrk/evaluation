
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [9007199254740992,-481640012,65537,-65537,2147483649,4096,-15,9007199254740992,-13,-35475];
FuzzerInjectionPoint(2);
const v3 = [25013,62360,-9,62535,268435439,-4294967295,1469048183,1165473077];
FuzzerInjectionPoint(3);
const v4 = [-31666];
FuzzerInjectionPoint(4);
function f5(a6, a7, a8, a9) {
FuzzerInjectionPoint(5);
    const v10 = { h: a7, ...v2, g: a9, __proto__: v3 };
FuzzerInjectionPoint(6);
    return 0.8366236763696246;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f5(v4, 5.0);
FuzzerInjectionPoint(9);
f5(v4, 0.8366236763696246, v3, 5.0);
FuzzerInjectionPoint(10);