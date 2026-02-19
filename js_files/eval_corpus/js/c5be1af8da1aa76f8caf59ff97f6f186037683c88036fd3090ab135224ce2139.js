
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    return a1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function F2(a4, a5, a6, a7) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v8 = [-3.0,1e-15];
FuzzerInjectionPoint(8);
let v9 = [-481.3956887826363,1.5858639039294836e+308,-240.08425972034524,-207.82247318427994,-1000.0,909431.593609958];
FuzzerInjectionPoint(9);
function f10(a11) {
FuzzerInjectionPoint(10);
    if (!a11) {
FuzzerInjectionPoint(11);
        try { v9.findLastIndex(v9); } catch (e) {}
FuzzerInjectionPoint(12);
        const v13 = %WasmArray();
FuzzerInjectionPoint(13);
        const v14 = F2 instanceof f0;
FuzzerInjectionPoint(14);
        v14 && v14;
FuzzerInjectionPoint(15);
        [...v9] = v8;
FuzzerInjectionPoint(16);
        v13?.[64];
FuzzerInjectionPoint(17);
        for (let v17 = 0; v17 < 5; v17++) {
FuzzerInjectionPoint(18);
            f0(F2);
FuzzerInjectionPoint(19);
        }
FuzzerInjectionPoint(20);
        try {
FuzzerInjectionPoint(21);
        } catch(e19) {
FuzzerInjectionPoint(22);
        }
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    return a11;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
f10(f0);
FuzzerInjectionPoint(27);
f10();
FuzzerInjectionPoint(28);
%OptimizeFunctionOnNextCall(f10);
FuzzerInjectionPoint(29);
f10(F2);
FuzzerInjectionPoint(30);