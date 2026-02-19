
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    try { new a2(a2, a2); } catch (e) {}
FuzzerInjectionPoint(3);
    a4.d = a4;
FuzzerInjectionPoint(4);
    class C6 {

    }
FuzzerInjectionPoint(6);
    let v8;
FuzzerInjectionPoint(7);
    try { v8 = Math.asinh(Float32Array); } catch (e) {}
FuzzerInjectionPoint(8);
    v8 - v8;
FuzzerInjectionPoint(9);
    const v10 = Math.log10(Math);
FuzzerInjectionPoint(10);
    const v11 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(11);
    const v13 = [-1000000.0];
FuzzerInjectionPoint(12);
    v13[0] = v13;
FuzzerInjectionPoint(13);
    function f14(a15, a16, a17) {
FuzzerInjectionPoint(14);
        a17 >> a17;
FuzzerInjectionPoint(15);
        return a3;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    const v19 = f14(f14, C6, v10);
FuzzerInjectionPoint(18);
    try { v19.of(v10, f1); } catch (e) {}
FuzzerInjectionPoint(19);
    return f14(v11, v13, -4);
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
const v22 = f1(Float32Array, Float32Array, Float32Array);
FuzzerInjectionPoint(22);
f1(v22, v22, v22);
FuzzerInjectionPoint(23);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(24);
f1(Float32Array, Float32Array, v22);