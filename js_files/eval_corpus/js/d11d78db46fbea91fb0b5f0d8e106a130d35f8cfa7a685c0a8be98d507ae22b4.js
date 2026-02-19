
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Float64Array();
FuzzerInjectionPoint(2);
function f3(a4, a5) {
FuzzerInjectionPoint(3);
    function F7(a9) {
FuzzerInjectionPoint(4);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v12 = new Uint8ClampedArray(54109);
FuzzerInjectionPoint(7);
    new F7(F7, ...v12, 4096);
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f3();
FuzzerInjectionPoint(10);
f3();
FuzzerInjectionPoint(11);