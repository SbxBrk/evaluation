
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -62040;
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    const v3 = new ArrayBuffer();
FuzzerInjectionPoint(4);
    const v5 = new DataView(v3);
FuzzerInjectionPoint(5);
    try { v5.getInt32(ArrayBuffer); } catch (e) {}
FuzzerInjectionPoint(6);
    v0--;
FuzzerInjectionPoint(7);
    let v8;
FuzzerInjectionPoint(8);
    try { v8 = v5.getInt32(ArrayBuffer); } catch (e) {}
FuzzerInjectionPoint(9);
    function f9(a10, a11) {
FuzzerInjectionPoint(10);
        const v12 = { c: v8 };
FuzzerInjectionPoint(11);
        return v0;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return DataView;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(18);
f1();
FuzzerInjectionPoint(19);