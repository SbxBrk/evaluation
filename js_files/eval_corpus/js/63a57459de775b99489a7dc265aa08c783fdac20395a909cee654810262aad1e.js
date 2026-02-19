
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
[v0,v0,v0,v0,v0];
FuzzerInjectionPoint(3);
const v3 = [257n,v0];
FuzzerInjectionPoint(4);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(5);
    return f4;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
v3.valueOf = f4;
FuzzerInjectionPoint(8);
[1e-15,1.6743556454428457e+308,-1.2190122765378053,-4.0,NaN,-1e-15,510512.33461371856,2.2250738585072014e-308,0.8696997926550749];
FuzzerInjectionPoint(9);
const v10 = new WeakSet();
FuzzerInjectionPoint(10);
let v11;
FuzzerInjectionPoint(11);
try { v11 = v10.delete(); } catch (e) {}
FuzzerInjectionPoint(12);
function f12() {
FuzzerInjectionPoint(13);
    v11 | !v11;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v17 = new Int8Array();
FuzzerInjectionPoint(16);
v17.indexOf();
FuzzerInjectionPoint(17);
%PrepareFunctionForOptimization(f12);
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f12);
FuzzerInjectionPoint(19);
f12();
FuzzerInjectionPoint(20);