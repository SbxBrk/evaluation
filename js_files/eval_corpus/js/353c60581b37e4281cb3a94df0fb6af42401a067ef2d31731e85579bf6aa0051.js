
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = this.SyntaxError;
FuzzerInjectionPoint(2);
const v2 = t0();
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    return f3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f4(a5) {
FuzzerInjectionPoint(7);
    return this;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(v2, "cause", { configurable: true, get: f3, set: f4 });
FuzzerInjectionPoint(10);
const v7 = new Map();
FuzzerInjectionPoint(11);
v7.set(v2);
FuzzerInjectionPoint(12);
const v9 = { c: v7 };
FuzzerInjectionPoint(13);
d8.serializer.serialize(v9);
FuzzerInjectionPoint(14);