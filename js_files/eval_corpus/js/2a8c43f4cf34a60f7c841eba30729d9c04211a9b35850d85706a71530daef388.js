
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Date.now();
FuzzerInjectionPoint(2);
const v2 = {};
FuzzerInjectionPoint(3);
function f3(a4, a5) {
FuzzerInjectionPoint(4);
    return v1;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v2[Symbol.toPrimitive] = f3;
FuzzerInjectionPoint(7);
const v10 = new Int16Array(3712);
FuzzerInjectionPoint(8);
const v11 = v10.join(v2);
FuzzerInjectionPoint(9);
function f12(a13) {
FuzzerInjectionPoint(10);
    return Int16Array;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const t11 = f12.constructor;
FuzzerInjectionPoint(13);
t11(v11);
FuzzerInjectionPoint(14);