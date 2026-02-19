
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -62040;
FuzzerInjectionPoint(2);
let v1 = -4383;
FuzzerInjectionPoint(3);
v1--;
FuzzerInjectionPoint(4);
1910627010 & 1910627010;
FuzzerInjectionPoint(5);
[-411812767,-16466];
FuzzerInjectionPoint(6);
function f7() {
FuzzerInjectionPoint(7);
    const v9 = new ArrayBuffer();
FuzzerInjectionPoint(8);
    const v11 = new DataView(v9);
FuzzerInjectionPoint(9);
    let v12;
FuzzerInjectionPoint(10);
    try { v12 = v11.getInt32(ArrayBuffer); } catch (e) {}
FuzzerInjectionPoint(11);
    v12 ?? v12;
FuzzerInjectionPoint(12);
    v0--;
FuzzerInjectionPoint(13);
    try { v11.getInt32(ArrayBuffer); } catch (e) {}
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v16 = f7();
FuzzerInjectionPoint(16);
try { v16.getFloat32(); } catch (e) {}
FuzzerInjectionPoint(17);
f7();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(19);
f7();
FuzzerInjectionPoint(20);