
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Symbol.asyncIterator;
FuzzerInjectionPoint(2);
const v3 = [11,-46062,11,8402];
FuzzerInjectionPoint(3);
for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(4);
    v3[v4];
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f8() {
FuzzerInjectionPoint(7);
    class C10 extends Uint8Array {

        6;

    }
FuzzerInjectionPoint(10);
    for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(11);
        function F12(a14) {
FuzzerInjectionPoint(12);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        const v17 = new Uint8ClampedArray(4096);
FuzzerInjectionPoint(15);
        new Float32Array(F12, ...v17, 4096);
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f8();
FuzzerInjectionPoint(19);
f8();
FuzzerInjectionPoint(20);
%OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(21);
f8();