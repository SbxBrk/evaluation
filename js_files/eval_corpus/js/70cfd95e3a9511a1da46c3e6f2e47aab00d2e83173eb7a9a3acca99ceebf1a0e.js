
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 512;
FuzzerInjectionPoint(2);
function F3(a5, a6, a7, a8) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    this.hasOwnProperty(a8);
FuzzerInjectionPoint(5);
    const v10 = this.constructor;
FuzzerInjectionPoint(6);
    try { new v10(-28535, F3, this, v10); } catch (e) {}
FuzzerInjectionPoint(7);
    ("undefined").constructor.fromCharCode(1, 4294967296, F3, a8).localeCompare();
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
function f17() {
FuzzerInjectionPoint(10);
    return ++v0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
F3[Symbol.toPrimitive] = f17;
FuzzerInjectionPoint(13);
new F3(-28535, v0, 4294967296, 4294967296);
FuzzerInjectionPoint(14);