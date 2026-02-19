
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Date.UTC;
FuzzerInjectionPoint(2);
let v2;
FuzzerInjectionPoint(3);
try { v2 = new v1(); } catch (e) {}
FuzzerInjectionPoint(4);
function f3() {
FuzzerInjectionPoint(5);
    const v5 = ([536870912,4])[1];
FuzzerInjectionPoint(6);
    v2 * (v5 | v5);
FuzzerInjectionPoint(7);
    return v5;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f3();
FuzzerInjectionPoint(10);
f3();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(12);
f3();
FuzzerInjectionPoint(13);