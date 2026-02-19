
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 512;
FuzzerInjectionPoint(2);
function F2(a4, a5, a6, a7) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    const v8 = this.constructor;
FuzzerInjectionPoint(5);
    try { new v8(); } catch (e) {}
FuzzerInjectionPoint(6);
    ("J").constructor.fromCharCode(v0, 4294967296, F2).localeCompare();
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function f14() {
FuzzerInjectionPoint(9);
    --v0;
FuzzerInjectionPoint(10);
    return v0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v17 = Symbol.toPrimitive;
FuzzerInjectionPoint(13);
F2[v17] = f14;
FuzzerInjectionPoint(14);
new F2(Symbol, 4294967296, v17, v17);
FuzzerInjectionPoint(15);