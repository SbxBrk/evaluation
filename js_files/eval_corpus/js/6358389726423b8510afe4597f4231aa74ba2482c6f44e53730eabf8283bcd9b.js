
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    a3.g = BigInt64Array;
FuzzerInjectionPoint(3);
    return a2;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(6);
    const t5 = Math.constructor;
FuzzerInjectionPoint(7);
    const v11 = t5("flags");
FuzzerInjectionPoint(8);
    v11[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(9);
    return v11;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v14 = f6(Math, BigInt64Array, f6);
FuzzerInjectionPoint(12);
try { v14.localeCompare(v14, f1, v14); } catch (e) {}
FuzzerInjectionPoint(13);
const v16 = f6();
FuzzerInjectionPoint(14);
function f17() {
FuzzerInjectionPoint(15);
    return "flags";
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
v16[Symbol.toPrimitive] = f17;
FuzzerInjectionPoint(18);