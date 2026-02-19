
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = Symbol.toPrimitive;
FuzzerInjectionPoint(2);
Object.defineProperty(Float32Array, v4, { value: Symbol });
FuzzerInjectionPoint(3);
const v6 = constructor();
FuzzerInjectionPoint(4);
function f7() {
FuzzerInjectionPoint(5);
    return v4;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f7.minimumFractionDigits = 13;
FuzzerInjectionPoint(8);
v6.constructor = f7;
FuzzerInjectionPoint(9);
const v8 = v6.Intl;
FuzzerInjectionPoint(10);
const t9 = v8.NumberFormat;
FuzzerInjectionPoint(11);
const v10 = t9(v8, constructor);
FuzzerInjectionPoint(12);
try { v10.formatRangeToParts(Float32Array, 59); } catch (e) {}
FuzzerInjectionPoint(13);
v10.formatToParts();
FuzzerInjectionPoint(14);