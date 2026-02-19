
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1.0,-1000000.0,0.9149259950567967];
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    class C6 extends a5 {

    }
FuzzerInjectionPoint(5);
    function f7(a8, a9, a10) {
FuzzerInjectionPoint(6);
        try { a8.caller(a9, a9); } catch (e) {}
FuzzerInjectionPoint(7);
        return a3;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f7(f7);
FuzzerInjectionPoint(10);
    for (let v13 = 0; v13 < 5; v13++) {
FuzzerInjectionPoint(11);
        v0[2] = v13;
FuzzerInjectionPoint(12);
        v13++;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return f7;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v15 = f2(Float32Array, Float32Array, Float32Array);
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(18);
f2(Float32Array, Float32Array, v15);