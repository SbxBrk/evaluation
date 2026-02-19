
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    function f2() {
FuzzerInjectionPoint(3);
        const v5 = new SharedArrayBuffer(3489);
FuzzerInjectionPoint(4);
        new Float64Array(v5);
FuzzerInjectionPoint(5);
        return SharedArrayBuffer;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return f2;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(Set, "constructor", { enumerable: true, get: f1 });
FuzzerInjectionPoint(10);
function F9(a11, a12) {
FuzzerInjectionPoint(11);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(12);
    const v13 = a12.constructor;
FuzzerInjectionPoint(13);
    try { v13(F9); } catch (e) {}
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
new F9(Date, Set);
FuzzerInjectionPoint(16);