
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new Int32Array(1000);
FuzzerInjectionPoint(2);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(3);
    function f9() {
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    function f10(a11) {
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f10();
FuzzerInjectionPoint(8);
    const v13 = f10(f9);
FuzzerInjectionPoint(9);
    const v14 = f10();
FuzzerInjectionPoint(10);
    try { f10.fill(v14); } catch (e) {}
FuzzerInjectionPoint(11);
    let v16 = -2;
FuzzerInjectionPoint(12);
    v16++;
FuzzerInjectionPoint(13);
    const v20 = new Uint32Array(3127);
FuzzerInjectionPoint(14);
    function f22() {
FuzzerInjectionPoint(15);
        return v20;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    [BigInt64Array,f22,...BigInt64Array] = f22();
FuzzerInjectionPoint(18);
    const v28 = {

        ...v4,

        __proto__: v4,

        [v13](a25, a26, a27) {
FuzzerInjectionPoint(22);
        },

        3836: Float32Array,

    };
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
f5();
FuzzerInjectionPoint(27);
f5();