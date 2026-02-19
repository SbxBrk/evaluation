
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Date {

}
FuzzerInjectionPoint(3);
const v5 = new Uint8ClampedArray(4096);
FuzzerInjectionPoint(4);
new Float32Array(C1, ...v5, 4096);
FuzzerInjectionPoint(5);
class C7 {

}
FuzzerInjectionPoint(7);
const v8 = new C7();
FuzzerInjectionPoint(8);
v8.constructor;
FuzzerInjectionPoint(9);
function f10() {
FuzzerInjectionPoint(10);
    for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(11);
        Float32Array.f = Float32Array;
FuzzerInjectionPoint(12);
        const v12 = new Float32Array();
FuzzerInjectionPoint(13);
        let v13;
FuzzerInjectionPoint(14);
        try { v13 = v12.map(C7); } catch (e) {}
FuzzerInjectionPoint(15);
        try { v13(v12); } catch (e) {}
FuzzerInjectionPoint(16);
        try { v13.map(); } catch (e) {}
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f10();
FuzzerInjectionPoint(20);
f10();
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f10);
FuzzerInjectionPoint(22);
f10();