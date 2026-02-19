
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint8Array(1794);
FuzzerInjectionPoint(2);
function F4(a6, a7, a8, a9) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    function f10(a11, a12, a13) {
FuzzerInjectionPoint(5);
        try { a11(v3); } catch (e) {}
FuzzerInjectionPoint(6);
        const v16 = new Uint32Array(a12, a12, a13);
FuzzerInjectionPoint(7);
        const v18 = new Int8Array(a11);
FuzzerInjectionPoint(8);
        v18.reverse();
FuzzerInjectionPoint(9);
        const v21 = [];
FuzzerInjectionPoint(10);
        return Reflect.apply(v16.sort, v18, v21);
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f10(f10);
FuzzerInjectionPoint(13);
    v3[8] = a8;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v25 = new F4(1794, 1794, 4);
FuzzerInjectionPoint(16);
new F4(v25, v25, F4, 4);
FuzzerInjectionPoint(17);