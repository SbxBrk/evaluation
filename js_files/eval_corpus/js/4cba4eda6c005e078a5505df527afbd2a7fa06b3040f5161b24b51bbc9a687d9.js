
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray(10);
FuzzerInjectionPoint(2);
const v6 = new Uint8Array();
FuzzerInjectionPoint(3);
function f7(a8) {
FuzzerInjectionPoint(4);
    const v9 = {};
FuzzerInjectionPoint(5);
    v9.f = 809;
FuzzerInjectionPoint(6);
    v9.f = v9;
FuzzerInjectionPoint(7);
    const v10 = v6[809];
FuzzerInjectionPoint(8);
    v10 ?? v10;
FuzzerInjectionPoint(9);
    let v12;
FuzzerInjectionPoint(10);
    try { v12 = v10(v10, v10, 809, f7, a8, Int8Array); } catch (e) {}
FuzzerInjectionPoint(11);
    v12 ?? v12;
FuzzerInjectionPoint(12);
    this[10] = a8;
FuzzerInjectionPoint(13);
    this[10] = v2;
FuzzerInjectionPoint(14);
    this[10] = 10;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f7();
FuzzerInjectionPoint(17);
f7();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(19);
f7(v2);
FuzzerInjectionPoint(20);