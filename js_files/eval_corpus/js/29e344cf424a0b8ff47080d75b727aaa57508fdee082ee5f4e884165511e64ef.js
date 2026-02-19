
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Uint8Array.bind();
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    try { a6.apply(a4, "string"); } catch (e) {}
FuzzerInjectionPoint(4);
    function F8(a10, a11, a12) {
FuzzerInjectionPoint(5);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
        this.c = v2;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    const v13 = new F8();
FuzzerInjectionPoint(9);
    const t8 = v13.c;
FuzzerInjectionPoint(10);
    new t8(v2, v13, f3, F8, "string");
FuzzerInjectionPoint(11);
    return f3;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v16 = f3(v2, v2, v2);
FuzzerInjectionPoint(14);
f3();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(16);
f3(Uint8Array, v2, v16);
FuzzerInjectionPoint(17);