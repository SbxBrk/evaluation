
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
    function F4() {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    return F4;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v7 = Symbol.toPrimitive;
FuzzerInjectionPoint(8);
constructor[v7] = f2;
FuzzerInjectionPoint(9);
const t8 = constructor("bigint", Symbol).Intl.NumberFormat;
FuzzerInjectionPoint(10);
const v11 = t8(v7, v7);
FuzzerInjectionPoint(11);
try { v11.formatRangeToParts(constructor, "bigint"); } catch (e) {}
FuzzerInjectionPoint(12);