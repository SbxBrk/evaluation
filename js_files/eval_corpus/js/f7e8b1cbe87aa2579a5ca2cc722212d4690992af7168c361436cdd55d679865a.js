
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1;
FuzzerInjectionPoint(2);
try { v1 = Float64Array(Float64Array, Float64Array, Float64Array); } catch (e) {}
FuzzerInjectionPoint(3);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(4);
    let v6;
FuzzerInjectionPoint(5);
    try { v6 = new a4(); } catch (e) {}
FuzzerInjectionPoint(6);
    const v7 = {};
FuzzerInjectionPoint(7);
    const v9 = v7.constructor.is(v6);
FuzzerInjectionPoint(8);
    function f10(a11) {
FuzzerInjectionPoint(9);
        return v7;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    v1 && v9;
FuzzerInjectionPoint(12);
    return f2;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f2(Float64Array, f2, f2);
FuzzerInjectionPoint(15);
f2(Float64Array, Float64Array, f2);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(17);
f2();
FuzzerInjectionPoint(18);