
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Int8Array();
FuzzerInjectionPoint(2);
let v4 = 934;
FuzzerInjectionPoint(3);
v4--;
FuzzerInjectionPoint(4);
function F6() {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    v3[0] = v4;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function f8(a9, a10) {
FuzzerInjectionPoint(9);
    a9.name = a9;
FuzzerInjectionPoint(10);
    const v11 = a10?.constructor;
FuzzerInjectionPoint(11);
    v11.e = v11;
FuzzerInjectionPoint(12);
    try { v11(); } catch (e) {}
FuzzerInjectionPoint(13);
    const v13 = new F6();
FuzzerInjectionPoint(14);
    const v14 = v13?.constructor;
FuzzerInjectionPoint(15);
    try { v14(); } catch (e) {}
FuzzerInjectionPoint(16);
    class C16 {

    }
FuzzerInjectionPoint(18);
    const v17 = C16.name;
FuzzerInjectionPoint(19);
    try { v17.blink(); } catch (e) {}
FuzzerInjectionPoint(20);
    for (const v19 in C16) {
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    return a10;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
const t23 = f8(F6, f8);
FuzzerInjectionPoint(25);
t23(Int16Array, Float32Array);
FuzzerInjectionPoint(26);
%OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(27);
f8(v4, F6);