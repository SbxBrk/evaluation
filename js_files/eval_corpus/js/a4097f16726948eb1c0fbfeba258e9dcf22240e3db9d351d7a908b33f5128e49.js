
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = new Float64Array(a3, a2);
FuzzerInjectionPoint(3);
    function f6(a7) {
FuzzerInjectionPoint(4);
        ("m").codePointAt(v5.byteLength);
FuzzerInjectionPoint(5);
        return f6;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f6();
FuzzerInjectionPoint(8);
    f6(Float64Array);
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);