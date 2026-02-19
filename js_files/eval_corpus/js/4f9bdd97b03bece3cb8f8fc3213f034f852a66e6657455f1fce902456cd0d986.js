
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    const v3 = {};
FuzzerInjectionPoint(3);
    function f5(a6, a7, a8, a9) {
FuzzerInjectionPoint(4);
        a8 - a8;
FuzzerInjectionPoint(5);
        a6 / a6;
FuzzerInjectionPoint(6);
        a9 >>> a9;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    try { f5(v3, v3, "g", -2n); } catch (e) {}
FuzzerInjectionPoint(9);
    const v14 = { a: -4294967295 };
FuzzerInjectionPoint(10);
    const v17 = [536870912,4] >> 45324;
FuzzerInjectionPoint(11);
    v17 ^ v17;
FuzzerInjectionPoint(12);
    v14.a;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f2();
FuzzerInjectionPoint(15);
f2();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(17);
f2();
FuzzerInjectionPoint(18);