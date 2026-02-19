
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint8Array();
FuzzerInjectionPoint(2);
function F2(a4, a5, a6) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v7 = new F2();
FuzzerInjectionPoint(6);
function f8() {
FuzzerInjectionPoint(7);
    return v1;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
function f9(a10) {
FuzzerInjectionPoint(10);
    return f8;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
Object.defineProperty(v7, "a", { configurable: true, enumerable: true, get: f8, set: f9 });
FuzzerInjectionPoint(13);
d8.serializer.serialize(v7);
FuzzerInjectionPoint(14);