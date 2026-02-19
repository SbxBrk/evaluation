
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f2() {
FuzzerInjectionPoint(3);
        const v4 = new Float32Array(Float64Array);
FuzzerInjectionPoint(4);
        return v4[1];
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v6 = f2();
FuzzerInjectionPoint(7);
    v6 << v6;
FuzzerInjectionPoint(8);
    Math.floor(Math);
FuzzerInjectionPoint(9);
    return f2;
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