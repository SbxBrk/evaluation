
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Date.now();
FuzzerInjectionPoint(2);
const v3 = {};
FuzzerInjectionPoint(3);
function f4(a5, a6) {
FuzzerInjectionPoint(4);
    return v2;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v3[Symbol.toPrimitive] = f4;
FuzzerInjectionPoint(7);
const v11 = new Int16Array(3712);
FuzzerInjectionPoint(8);
const v12 = v11.join(v3);
FuzzerInjectionPoint(9);
function f13(a14) {
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const t10 = f13.constructor;
FuzzerInjectionPoint(12);
t10(v12);
FuzzerInjectionPoint(13);