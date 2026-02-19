
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = Array(10);
FuzzerInjectionPoint(2);
function F4(a6, a7) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v8 = { __proto__: v3 };
FuzzerInjectionPoint(6);
function f9() {
FuzzerInjectionPoint(7);
    return 12;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(v8, 2, { get: f9 });
FuzzerInjectionPoint(10);
const v10 = [1000.0];
FuzzerInjectionPoint(11);
v10[Symbol.toPrimitive] = f9;
FuzzerInjectionPoint(12);
const v16 = constructor().Intl.Collator;
FuzzerInjectionPoint(13);
v16.numeric = F4;
FuzzerInjectionPoint(14);
v16.ignorePunctuation = v10;
FuzzerInjectionPoint(15);
v16(v16, v16).compare(v8, v10);
FuzzerInjectionPoint(16);