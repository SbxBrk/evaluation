
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v7 = undefined;
FuzzerInjectionPoint(2);
const v8 = {};
FuzzerInjectionPoint(3);
v7 = Uint8Array;
FuzzerInjectionPoint(4);
try { new Uint8Array(); } catch (e) {}
FuzzerInjectionPoint(5);
class C10 {

}
FuzzerInjectionPoint(7);
const v12 = Array();
FuzzerInjectionPoint(8);
function f13() {
FuzzerInjectionPoint(9);
    function f14(a15) {
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    function f16(a17, a18, a19) {
FuzzerInjectionPoint(12);
        new Date(WeakSet);
FuzzerInjectionPoint(13);
        function f23() {
FuzzerInjectionPoint(14);
            return Math;
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
        f23();
FuzzerInjectionPoint(17);
        const v28 = f14 * 23588;
FuzzerInjectionPoint(18);
        v28 ** v28;
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    const v30 = f16();
FuzzerInjectionPoint(21);
    try { v12(); } catch (e) {}
FuzzerInjectionPoint(22);
    class C32 {

        [C10] = v30;

        [0.6605149937330983];

        static [Float32Array] = f13;

    }
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
f13();
FuzzerInjectionPoint(29);
f13();
FuzzerInjectionPoint(30);
%OptimizeMaglevOnNextCall(f13);
FuzzerInjectionPoint(31);
for (let i = 0; i < 50; i++) {
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
f13();