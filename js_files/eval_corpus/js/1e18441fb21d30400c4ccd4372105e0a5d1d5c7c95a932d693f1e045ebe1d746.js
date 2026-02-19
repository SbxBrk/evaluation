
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
    try { new v8(4294967296, 4294967296, F2); } catch (e) {}
FuzzerInjectionPoint(6);
    ("J").constructor.fromCharCode(1, 4294967296, F2, a7).localeCompare();
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function f15() {
FuzzerInjectionPoint(9);
    return --v0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
F2[Symbol.toPrimitive] = f15;
FuzzerInjectionPoint(12);
new F2(4294967296, v0, F2, v0);
FuzzerInjectionPoint(13);