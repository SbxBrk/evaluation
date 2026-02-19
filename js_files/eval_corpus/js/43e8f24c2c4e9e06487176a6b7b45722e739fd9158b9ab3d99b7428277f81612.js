
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[-10,-11,9007199254740992,-2147483649,10,1953511435,3,9223372036854775807,1919671352];
FuzzerInjectionPoint(2);
const v3 = [1972170607,256,0,-10191,16098,-9,0,2147483648,-1,4096];
FuzzerInjectionPoint(3);
const v4 = [-1843712968,-128,63189,1073741824];
FuzzerInjectionPoint(4);
function F10(a12, a13) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    this.d = a13;
FuzzerInjectionPoint(7);
    this.a = -39037n;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
new F10(v4, -216733085);
FuzzerInjectionPoint(10);
new F10(v3, -216733085);
FuzzerInjectionPoint(11);
class C20 extends Int16Array {

    set c(a22) {
FuzzerInjectionPoint(13);
        switch (7) {

            default:
FuzzerInjectionPoint(15);
                "growable" > a22;
FuzzerInjectionPoint(16);
                break;
FuzzerInjectionPoint(17);
            case v3:
FuzzerInjectionPoint(18);
                super.with(7, this);
FuzzerInjectionPoint(19);
                for (let v25 = 0; v25 < 32; v25++) {
FuzzerInjectionPoint(20);
                    class C27 {

                        #g;

                    }
FuzzerInjectionPoint(23);
                    class C28 extends C27 {

                    }
FuzzerInjectionPoint(25);
                    function f29(a30, a31, a32) {
FuzzerInjectionPoint(26);
                        for (let v33 = 0; v33 < 5; v33++) {
FuzzerInjectionPoint(27);
                            new C28();
FuzzerInjectionPoint(28);
                            v33++;
FuzzerInjectionPoint(29);
                        }
FuzzerInjectionPoint(30);
                    }
FuzzerInjectionPoint(31);
                    %OptimizeFunctionOnNextCall(f29);
FuzzerInjectionPoint(32);
                    f29();
FuzzerInjectionPoint(33);
                }
FuzzerInjectionPoint(34);
                break;
FuzzerInjectionPoint(35);
            case a22:
FuzzerInjectionPoint(36);
                break;
FuzzerInjectionPoint(37);
            case 10:
FuzzerInjectionPoint(38);
                const v37 = {};
FuzzerInjectionPoint(39);
                break;
FuzzerInjectionPoint(40);
        }
FuzzerInjectionPoint(41);
    }

}
FuzzerInjectionPoint(43);
const v38 = new C20();
FuzzerInjectionPoint(44);
v38.length = v38;
FuzzerInjectionPoint(45);
const v39 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(51);
class C40 {

    constructor(a42, a43) {
FuzzerInjectionPoint(53);
        gc({ execution: "async" });
FuzzerInjectionPoint(54);
    }

}
FuzzerInjectionPoint(56);
const t59 = C40.constructor;
FuzzerInjectionPoint(57);
new t59();
FuzzerInjectionPoint(58);
const v63 = {

    toString(a51, a52, a53, a54) {
FuzzerInjectionPoint(60);
        function f55(a56, a57, a58, a59) {
FuzzerInjectionPoint(61);
            const v60 = { ...this };
FuzzerInjectionPoint(62);
            v60.quit(v60, C20);
FuzzerInjectionPoint(63);
            return v39;
FuzzerInjectionPoint(64);
        }
FuzzerInjectionPoint(65);
        f55.arguments = f55;
FuzzerInjectionPoint(66);
        f55(Int16Array, Int16Array, this, v38);
FuzzerInjectionPoint(67);
        return v39;
FuzzerInjectionPoint(68);
    },

};