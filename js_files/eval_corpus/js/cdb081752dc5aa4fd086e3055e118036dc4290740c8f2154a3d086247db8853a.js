
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int16Array();
FuzzerInjectionPoint(2);
function f10(a11, a12, a13) {
FuzzerInjectionPoint(3);
    class C15 {

        static [512] = 16;

    }
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f10();
FuzzerInjectionPoint(8);
f10();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f10);
FuzzerInjectionPoint(10);
f10();
FuzzerInjectionPoint(11);
function f19(a20, a21, a22) {
FuzzerInjectionPoint(12);
    const v23 = {};
FuzzerInjectionPoint(13);
    v23.undefined = v2;
FuzzerInjectionPoint(14);
    try { v23.undefined(v23); } catch (e) {}
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f19(Uint32Array, Int32Array, undefined);
FuzzerInjectionPoint(17);
const v26 = f19(f19, f19, f19);
FuzzerInjectionPoint(18);
v26 ?? v26;
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f19);
FuzzerInjectionPoint(20);
f19();