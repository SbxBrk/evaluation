
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        return f0;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    try { Math(f0, f0); } catch (e) {}
FuzzerInjectionPoint(6);
    Math.floor(!f1);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v8 = Array(122);
FuzzerInjectionPoint(9);
const v9 = [3.0,-4.0,1.7976931348623157e+308,-1.0,-7.081833756406592];
FuzzerInjectionPoint(10);
v9.toString = f0;
FuzzerInjectionPoint(11);
function f10(a11, a12) {
FuzzerInjectionPoint(12);
    return { 3: v9, __proto__: v8 };
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v14 = f10(f0, 122);
FuzzerInjectionPoint(15);
const v15 = f10();
FuzzerInjectionPoint(16);
v15.slice(v14, v15);
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);