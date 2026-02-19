
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int8Array(7);
FuzzerInjectionPoint(2);
new Float32Array(40);
FuzzerInjectionPoint(3);
new BigUint64Array(16);
FuzzerInjectionPoint(4);
class C15 {

}
FuzzerInjectionPoint(6);
function f18(a19, a20) {
FuzzerInjectionPoint(7);
    const v21 = {

        [a19]: a19,

        d: WeakSet,

        [WeakSet]: a20,

        h: "Dpc",

        [a20]: WeakSet,

        b: C15,

    };
FuzzerInjectionPoint(15);
    const v25 = {

        get unscopables() {
FuzzerInjectionPoint(17);
            return this;
FuzzerInjectionPoint(18);
        },

    };
FuzzerInjectionPoint(20);
    class C26 {

        [135.54224513105692] = -2147483647;

    }
FuzzerInjectionPoint(23);
    const v29 = new Date();
FuzzerInjectionPoint(24);
    v29.setUTCSeconds(v29, 4294967296);
FuzzerInjectionPoint(25);
    Math.tanh(4.326442132138112);
FuzzerInjectionPoint(26);
    const v34 = new C26();
FuzzerInjectionPoint(27);
    function f35(a36, a37, a38) {
FuzzerInjectionPoint(28);
        const v41 = {

            ...a38,

            ...v34,

            set d(a40) {
FuzzerInjectionPoint(32);
            },

        };
FuzzerInjectionPoint(34);
    }
FuzzerInjectionPoint(35);
    f35();
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
f18();
FuzzerInjectionPoint(38);
const v46 = new Uint8Array(255);
FuzzerInjectionPoint(39);
v46.find(f18);