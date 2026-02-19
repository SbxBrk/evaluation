
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[-3.0,-5.0,1000000000000.0,-1.1025397590514066e+308,0.6506145615583713,-0.0,-9.498643058430318e+307,-404553.43600599817,-64352.4486214302];
FuzzerInjectionPoint(2);
new Uint8Array(129);
FuzzerInjectionPoint(3);
const v10 = new WeakMap();
FuzzerInjectionPoint(4);
class C11 {

    constructor(a13, a14) {
FuzzerInjectionPoint(6);
        a13 ?? a13;
FuzzerInjectionPoint(7);
        const v16 = v10.set(v10);
FuzzerInjectionPoint(8);
        v16.delete(v16);
FuzzerInjectionPoint(9);
        v16.set(this);
FuzzerInjectionPoint(10);
    }

}
FuzzerInjectionPoint(12);
function f19(a20, a21) {
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v25 = new Int8Array(4294967296);
FuzzerInjectionPoint(15);
const v26 = v25[32];
FuzzerInjectionPoint(16);
try { v26.toString(Uint32Array); } catch (e) {}
FuzzerInjectionPoint(17);
new C11();
FuzzerInjectionPoint(18);
new Float32Array(1);
FuzzerInjectionPoint(19);
function f32() {
FuzzerInjectionPoint(20);
    const v34 = ("NFKC")?.trimStart;
FuzzerInjectionPoint(21);
    try { v34(); } catch (e) {}
FuzzerInjectionPoint(22);
    "NFKC" == "NFKC";
FuzzerInjectionPoint(23);
    return f32;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
const t24 = f32();
FuzzerInjectionPoint(26);
t24();
FuzzerInjectionPoint(27);
%OptimizeMaglevOnNextCall(f32);