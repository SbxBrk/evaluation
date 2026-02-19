
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array();
FuzzerInjectionPoint(2);
const v4 = new BigUint64Array();
FuzzerInjectionPoint(3);
function f7() {
FuzzerInjectionPoint(4);
    function f8(a9, a10, a11) {
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v12 = v4.length;
FuzzerInjectionPoint(7);
    let {...v13} = v4;
FuzzerInjectionPoint(8);
    v13[58];
FuzzerInjectionPoint(9);
    v2.copyWithin(-50997, 3354, v12);
FuzzerInjectionPoint(10);
    const v16 = [f8];
FuzzerInjectionPoint(11);
    v16[3];
FuzzerInjectionPoint(12);
    class C18 extends WeakSet {

        static 268435441 = v16;

    }
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f7();
FuzzerInjectionPoint(17);
f7();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(19);
f7();