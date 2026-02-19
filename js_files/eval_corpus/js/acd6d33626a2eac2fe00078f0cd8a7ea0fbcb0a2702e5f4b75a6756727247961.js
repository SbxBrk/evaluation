
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 4294967296;
FuzzerInjectionPoint(2);
function F2(a4, a5, a6, a7) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    const v8 = this.constructor;
FuzzerInjectionPoint(5);
    try { new v8(-28535, F2, this, v8); } catch (e) {}
FuzzerInjectionPoint(6);
    ("undefined").constructor.fromCharCode(1, v1, F2, a7).localeCompare();
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function f15() {
FuzzerInjectionPoint(9);
    return ++v1;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
F2[Symbol.toPrimitive] = f15;
FuzzerInjectionPoint(12);
new F2();
FuzzerInjectionPoint(13);