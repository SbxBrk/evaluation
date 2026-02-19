
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = new Int8Array();
FuzzerInjectionPoint(3);
    const v4 = v2["lastIndexOf"](...v2);
FuzzerInjectionPoint(4);
    class C5 {

    }
FuzzerInjectionPoint(6);
    v4 - v4;
FuzzerInjectionPoint(7);
    return f0;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(12);
f0();