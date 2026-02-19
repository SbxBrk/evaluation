
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = new Uint8ClampedArray(1254);
FuzzerInjectionPoint(5);
for (const v4 of v3) {
FuzzerInjectionPoint(6);
    function F5(a7, a8, a9) {
FuzzerInjectionPoint(7);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    const v10 = typeof f0;
FuzzerInjectionPoint(10);
    v10 === "string";
FuzzerInjectionPoint(11);
    f0 < v10;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);