
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new BigUint64Array(1677);
FuzzerInjectionPoint(2);
Uint32Array.name;
FuzzerInjectionPoint(3);
Uint32Array[1] = 2151;
FuzzerInjectionPoint(4);
new Uint32Array(Uint32Array);
FuzzerInjectionPoint(5);
Int8Array.length;
FuzzerInjectionPoint(6);
const v10 = new BigUint64Array(6);
FuzzerInjectionPoint(7);
v10[1];
FuzzerInjectionPoint(8);
new WeakSet();
FuzzerInjectionPoint(9);
function f14() {
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
function f16(a17, a18, a19) {
FuzzerInjectionPoint(12);
    class C21 {

        static [512] = 16;

    }
FuzzerInjectionPoint(15);
    return Uint32Array;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
try { f16(Int8Array, Int8Array, 512); } catch (e) {}
FuzzerInjectionPoint(18);
f16(f16, f16, f16);
FuzzerInjectionPoint(19);
const v24 = f16();
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f16);
FuzzerInjectionPoint(21);
f16(f16, 512, v24);