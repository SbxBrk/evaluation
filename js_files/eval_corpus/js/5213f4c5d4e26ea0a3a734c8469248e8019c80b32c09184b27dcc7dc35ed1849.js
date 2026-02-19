
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 215075125;
FuzzerInjectionPoint(2);
function F3(a5, a6, a7, a8) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    const v9 = this.constructor;
FuzzerInjectionPoint(5);
    try { new v9(-28535, F3, this, v9); } catch (e) {}
FuzzerInjectionPoint(6);
    ("seal").constructor.fromCharCode(1, 4294967296, F3, a8).localeCompare();
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function f16() {
FuzzerInjectionPoint(9);
    return ++v0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
F3[Symbol.toPrimitive] = f16;
FuzzerInjectionPoint(12);
new F3(v0, -28535, 4294967296, Symbol);
FuzzerInjectionPoint(13);