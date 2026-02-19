
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = new Float64Array(Float64Array, Float64Array, Float64Array);
FuzzerInjectionPoint(3);
    function f3(a4) {
FuzzerInjectionPoint(4);
        a4.constructor;
FuzzerInjectionPoint(5);
        return v2.byteLength;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    let v7 = f3(Float64Array);
FuzzerInjectionPoint(8);
    const v8 = v7--;
FuzzerInjectionPoint(9);
    f3(v7);
FuzzerInjectionPoint(10);
    return v8;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);