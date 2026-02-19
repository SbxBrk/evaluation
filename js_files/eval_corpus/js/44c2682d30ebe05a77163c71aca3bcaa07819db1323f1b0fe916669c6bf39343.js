
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [898559.1151097887,7.435041307049247e+307,0.035154928049867196,-1000.0];
FuzzerInjectionPoint(2);
v0.fill(v0, v0, v0);
FuzzerInjectionPoint(3);
let v4 = -58227;
FuzzerInjectionPoint(4);
function f5() {
FuzzerInjectionPoint(5);
    try { Math(); } catch (e) {}
FuzzerInjectionPoint(6);
    v4++;
FuzzerInjectionPoint(7);
    function f9() {
FuzzerInjectionPoint(8);
        return f9;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    const v10 = [];
FuzzerInjectionPoint(11);
    try { v10.forEach(f9); } catch (e) {}
FuzzerInjectionPoint(12);
    return f9;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f5();
FuzzerInjectionPoint(15);
f5();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(17);
f5();
FuzzerInjectionPoint(18);