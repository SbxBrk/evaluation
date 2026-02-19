
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    const v3 = new ArrayBuffer(ArrayBuffer, ArrayBuffer);
FuzzerInjectionPoint(5);
    const v5 = new DataView(v3);
FuzzerInjectionPoint(6);
    const v7 = [];
FuzzerInjectionPoint(7);
    [v7,v7,v7,v7,v7];
FuzzerInjectionPoint(8);
    const v10 = [257n,v7];
FuzzerInjectionPoint(9);
    function f11(a12, a13, a14) {
FuzzerInjectionPoint(10);
        return f11;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    v10.valueOf = f11;
FuzzerInjectionPoint(13);
    [1e-15,1.6743556454428457e+308,-1.2190122765378053,-4.0,NaN,-1e-15,510512.33461371856,2.2250738585072014e-308,0.8696997926550749];
FuzzerInjectionPoint(14);
    const v17 = new WeakSet();
FuzzerInjectionPoint(15);
    let v18;
FuzzerInjectionPoint(16);
    try { v18 = v17.delete(); } catch (e) {}
FuzzerInjectionPoint(17);
    function f19() {
FuzzerInjectionPoint(18);
        v18 | !v18;
FuzzerInjectionPoint(19);
        return C0;
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    const v23 = new Int8Array();
FuzzerInjectionPoint(22);
    v23.indexOf();
FuzzerInjectionPoint(23);
    %PrepareFunctionForOptimization(f19);
FuzzerInjectionPoint(24);
    %OptimizeMaglevOnNextCall(f19);
FuzzerInjectionPoint(25);
    f19();
FuzzerInjectionPoint(26);
    const v28 = Array(35537);
FuzzerInjectionPoint(27);
    v28.fill(1073741825);
FuzzerInjectionPoint(28);
    v28.shift();
FuzzerInjectionPoint(29);
    let v31;
FuzzerInjectionPoint(30);
    try { v31 = v5.getInt32(); } catch (e) {}
FuzzerInjectionPoint(31);
    return v31;
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
f1();
FuzzerInjectionPoint(34);
f1();
FuzzerInjectionPoint(35);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(36);
f1();