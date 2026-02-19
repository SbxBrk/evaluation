
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = f0.toLocaleString();
FuzzerInjectionPoint(3);
    const v3 = new Uint8Array();
FuzzerInjectionPoint(4);
    function F4(a6, a7, a8) {
FuzzerInjectionPoint(5);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v9 = new F4(f0, F4, Uint8Array);
FuzzerInjectionPoint(8);
    function f10() {
FuzzerInjectionPoint(9);
        return v3;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    function f11(a12) {
FuzzerInjectionPoint(12);
        return f10;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    Object.defineProperty(v9, "a", { configurable: true, enumerable: true, get: f10, set: f11 });
FuzzerInjectionPoint(15);
    const v14 = d8.serializer;
FuzzerInjectionPoint(16);
    const v17 = v1.replace(/Q0k/mds, /xyz{1,}^xxx$/vgy);
FuzzerInjectionPoint(17);
    const v19 = v17.split.constructor;
FuzzerInjectionPoint(18);
    try { v19(v17); } catch (e) {}
FuzzerInjectionPoint(19);
    return v14;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f0();
FuzzerInjectionPoint(22);