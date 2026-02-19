
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int8Array(7);
FuzzerInjectionPoint(2);
let v9 = 40;
FuzzerInjectionPoint(3);
v9++;
FuzzerInjectionPoint(4);
const v12 = new Float32Array(v9);
FuzzerInjectionPoint(5);
try { new BigUint64Array(v12, 347546145, 347546145); } catch (e) {}
FuzzerInjectionPoint(6);
class C16 {

}
FuzzerInjectionPoint(8);
function f19(a20, a21) {
FuzzerInjectionPoint(9);
    const v23 = ({ [a20]: a20, d: WeakSet, [WeakSet]: a21, h: "Dpc" })?.d;
FuzzerInjectionPoint(10);
    try { new v23(); } catch (e) {}
FuzzerInjectionPoint(11);
    const v28 = {

        get unscopables() {
FuzzerInjectionPoint(13);
        },

    };
FuzzerInjectionPoint(15);
    class C29 {

        [135.54224513105692] = -2147483647;

    }
FuzzerInjectionPoint(18);
    try { C29.toString(); } catch (e) {}
FuzzerInjectionPoint(19);
    const v33 = new Date();
FuzzerInjectionPoint(20);
    v33.setUTCSeconds(v33, 4294967296);
FuzzerInjectionPoint(21);
    try { Math.sign(Math); } catch (e) {}
FuzzerInjectionPoint(22);
    const v38 = Math.tanh(4.326442132138112);
FuzzerInjectionPoint(23);
    v38 - v38;
FuzzerInjectionPoint(24);
    const v40 = new C29();
FuzzerInjectionPoint(25);
    v40?.constructor;
FuzzerInjectionPoint(26);
    function f42(a43, a44, a45) {
FuzzerInjectionPoint(27);
        const v48 = {

            ...v40,

            set d(a47) {
FuzzerInjectionPoint(30);
            },

        };
FuzzerInjectionPoint(32);
        try { v48.propertyIsEnumerable(Date); } catch (e) {}
FuzzerInjectionPoint(33);
    }
FuzzerInjectionPoint(34);
    f42();
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
f19();
FuzzerInjectionPoint(37);
const v54 = new Uint8Array(255);
FuzzerInjectionPoint(38);
v54.find(f19);