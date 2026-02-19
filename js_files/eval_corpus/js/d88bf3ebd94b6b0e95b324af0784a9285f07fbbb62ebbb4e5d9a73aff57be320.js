
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f4(a5, a6) {
FuzzerInjectionPoint(4);
    const v7 = {

        [a5]: a5,

        d: WeakSet,

        [WeakSet]: a6,

        h: "Dpc",

        [a6]: WeakSet,

        b: C1,

    };
FuzzerInjectionPoint(12);
    const v11 = {

        get unscopables() {
FuzzerInjectionPoint(14);
            return "1671380069";
FuzzerInjectionPoint(15);
        },

    };
FuzzerInjectionPoint(17);
    const v12 = [1000000.0,128.27171097499968,1000000.0,-0.0,37.7133214126809,3.524437328103886,NaN];
FuzzerInjectionPoint(18);
    function f13(a14, a15) {
FuzzerInjectionPoint(19);
        v12[a14];
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    f13("1671380069");
FuzzerInjectionPoint(22);
    class C18 {

        [135.54224513105692] = -2147483647;

    }
FuzzerInjectionPoint(25);
    const v21 = new Date();
FuzzerInjectionPoint(26);
    v21.setUTCSeconds(v21, 4294967296);
FuzzerInjectionPoint(27);
    Math.tanh(4.326442132138112);
FuzzerInjectionPoint(28);
    const v26 = new C18();
FuzzerInjectionPoint(29);
    function f27(a28, a29, a30) {
FuzzerInjectionPoint(30);
        const v33 = {

            ...a30,

            ...v26,

            set d(a32) {
FuzzerInjectionPoint(34);
            },

        };
FuzzerInjectionPoint(36);
        return v33;
FuzzerInjectionPoint(37);
    }
FuzzerInjectionPoint(38);
    f27();
FuzzerInjectionPoint(39);
}
FuzzerInjectionPoint(40);
const v37 = new Uint8Array(255);
FuzzerInjectionPoint(41);
v37.find(f4);