
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    return 1.0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Object.defineProperty(d8, Symbol.toPrimitive, { enumerable: true, value: f2 });
FuzzerInjectionPoint(5);
const v7 = d8.serializer;
FuzzerInjectionPoint(6);
const t5 = v7.serialize;
FuzzerInjectionPoint(7);
const v10 = t5().transfer(d8);
FuzzerInjectionPoint(8);
try { v7.deserialize(v10); } catch (e) {}
FuzzerInjectionPoint(9);