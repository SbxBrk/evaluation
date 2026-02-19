
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [11,-46062,11,8402];
FuzzerInjectionPoint(3);
    const v2 = v1?.forEach;
FuzzerInjectionPoint(4);
    try { v2(v1, v1, v2, f0, f0); } catch (e) {}
FuzzerInjectionPoint(5);
    try { v1.at(v2); } catch (e) {}
FuzzerInjectionPoint(6);
    function f5() {
FuzzerInjectionPoint(7);
        return v1;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    try { new f5(); } catch (e) {}
FuzzerInjectionPoint(10);
    try { Math.expm1(); } catch (e) {}
FuzzerInjectionPoint(11);
    try { Math.acosh(f0); } catch (e) {}
FuzzerInjectionPoint(12);
    const v10 = !f5;
FuzzerInjectionPoint(13);
    v10 || v10;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0.call();
FuzzerInjectionPoint(16);
const v13 = [3.0,-4.0,1.7976931348623157e+308,-1.0,-7.081833756406592];
FuzzerInjectionPoint(17);
v13.toString = f0;
FuzzerInjectionPoint(18);
function f14(a15, a16) {
FuzzerInjectionPoint(19);
    return f14;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f14.__defineGetter__(v13, f14);
FuzzerInjectionPoint(22);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(23);
f0();
FuzzerInjectionPoint(24);