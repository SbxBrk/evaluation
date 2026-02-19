
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [5.0,-5.0];
FuzzerInjectionPoint(2);
let v1;
FuzzerInjectionPoint(3);
try { v1 = v0.toLocaleString(); } catch (e) {}
FuzzerInjectionPoint(4);
let v2 = undefined;
FuzzerInjectionPoint(5);
function f3() {
FuzzerInjectionPoint(6);
    v2--;
FuzzerInjectionPoint(7);
    let v6;
FuzzerInjectionPoint(8);
    try { v6 = Uint8ClampedArray(v2, v1); } catch (e) {}
FuzzerInjectionPoint(9);
    return v6;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f3();
FuzzerInjectionPoint(12);
f3();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(14);
f3();
FuzzerInjectionPoint(15);