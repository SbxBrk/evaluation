
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = new Float64Array();
FuzzerInjectionPoint(3);
    function f3(a4) {
FuzzerInjectionPoint(4);
        return v2.byteLength;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    let v6 = f3(Float64Array);
FuzzerInjectionPoint(7);
    v6--;
FuzzerInjectionPoint(8);
    f3();
FuzzerInjectionPoint(9);
    %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(10);
    f3(v6);
FuzzerInjectionPoint(11);
    return f0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);