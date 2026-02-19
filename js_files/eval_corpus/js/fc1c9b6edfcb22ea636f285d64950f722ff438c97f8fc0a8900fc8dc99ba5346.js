
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [-Infinity,-1000000000.0];
FuzzerInjectionPoint(2);
v2[5] = 6;
FuzzerInjectionPoint(3);
const v3 = {};
FuzzerInjectionPoint(4);
function f4() {
FuzzerInjectionPoint(5);
    return 6;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
v3[Symbol.toPrimitive] = f4;
FuzzerInjectionPoint(8);
v3.constructor.freeze(v2);
FuzzerInjectionPoint(9);
v2["indexOf"](1411735524, v3);
FuzzerInjectionPoint(10);