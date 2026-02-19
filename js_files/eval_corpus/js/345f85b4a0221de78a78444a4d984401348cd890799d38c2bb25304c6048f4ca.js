
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
const v3 = f0();
FuzzerInjectionPoint(4);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(5);
    try { a6(); } catch (e) {}
FuzzerInjectionPoint(6);
    function f10() {
FuzzerInjectionPoint(7);
        for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        return Array;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    const v12 = Array();
FuzzerInjectionPoint(12);
    v12.toString = f10;
FuzzerInjectionPoint(13);
    try { v12.toString(); } catch (e) {}
FuzzerInjectionPoint(14);
    try { v12.find(v3); } catch (e) {}
FuzzerInjectionPoint(15);
    return f10;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v15 = f4(f0, f4);
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(19);
f4(f0, v15, f0);
FuzzerInjectionPoint(20);