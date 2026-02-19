
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
let v7 = 64;
FuzzerInjectionPoint(4);
v7--;
FuzzerInjectionPoint(5);
try { v7.with(v7, "-2136352836"); } catch (e) {}
FuzzerInjectionPoint(6);
try { Uint8Array.toString(); } catch (e) {}
FuzzerInjectionPoint(7);
function f15() {
FuzzerInjectionPoint(8);
    const v17 = new ArrayBuffer(f15, ArrayBuffer);
FuzzerInjectionPoint(9);
    try { DataView.call(Int16Array); } catch (e) {}
FuzzerInjectionPoint(10);
    const v20 = new DataView(v17);
FuzzerInjectionPoint(11);
    let v21;
FuzzerInjectionPoint(12);
    try { v21 = v20.getInt32(); } catch (e) {}
FuzzerInjectionPoint(13);
    v21 ?? v21;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f15();
FuzzerInjectionPoint(16);
f15();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f15);
FuzzerInjectionPoint(18);
f15();
FuzzerInjectionPoint(19);