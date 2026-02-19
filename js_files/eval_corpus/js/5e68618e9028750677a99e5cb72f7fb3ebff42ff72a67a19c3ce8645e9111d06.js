
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [9007199254740990,-9007199254740990,256];
FuzzerInjectionPoint(2);
const v3 = {};
FuzzerInjectionPoint(3);
v3.defineProperty = 305842441;
FuzzerInjectionPoint(4);
const v5 = new Proxy(v2, v3);
FuzzerInjectionPoint(5);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(6);
    try { a9.pop(f6, a9, a8); } catch (e) {}
FuzzerInjectionPoint(7);
    return ({}).constructor.freeze(a9);
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
try { f6(v5, undefined, v5); } catch (e) {}
FuzzerInjectionPoint(10);
const v15 = { iterator: v2 };
FuzzerInjectionPoint(11);
d8.serializer.serialize(v15);
FuzzerInjectionPoint(12);