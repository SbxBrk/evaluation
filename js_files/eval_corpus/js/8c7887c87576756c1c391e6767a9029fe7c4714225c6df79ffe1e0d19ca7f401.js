
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    try { a3(); } catch (e) {}
FuzzerInjectionPoint(3);
    function f9(a10, a11, a12) {
FuzzerInjectionPoint(4);
        for (const v13 in a12) {
FuzzerInjectionPoint(5);
            v13[a12];
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f9(-536870912, -26165n, -536870912);
FuzzerInjectionPoint(9);
    f9(BigUint64Array, Int32Array, "23967842");
FuzzerInjectionPoint(10);
    return -26165n;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f2(f2);
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(14);
f2(-26165n, -536870912, -536870912);
FuzzerInjectionPoint(15);