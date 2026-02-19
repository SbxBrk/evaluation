
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
let v1;
FuzzerInjectionPoint(3);
try { v1 = v0.keys(); } catch (e) {}
FuzzerInjectionPoint(4);
function f2() {
FuzzerInjectionPoint(5);
    %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(6);
    const v4 = new ArrayBuffer();
FuzzerInjectionPoint(7);
    const v6 = new DataView(v4);
FuzzerInjectionPoint(8);
    let v7;
FuzzerInjectionPoint(9);
    try { v7 = v6.getInt16(); } catch (e) {}
FuzzerInjectionPoint(10);
    v1 ?? v7;
FuzzerInjectionPoint(11);
    return f2;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v9 = f2();
FuzzerInjectionPoint(14);
f2();
FuzzerInjectionPoint(15);
v9();
FuzzerInjectionPoint(16);