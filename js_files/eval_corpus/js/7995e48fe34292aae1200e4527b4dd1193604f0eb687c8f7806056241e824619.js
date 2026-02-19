
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    const v3 = {};
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v5 = ("maxByteLength").toUpperCase();
FuzzerInjectionPoint(5);
let v9 = -5n;
FuzzerInjectionPoint(6);
const t5 = "maxByteLength";
FuzzerInjectionPoint(7);
t5[10] = -43586n;
FuzzerInjectionPoint(8);
-14 >= "maxByteLength";
FuzzerInjectionPoint(9);
class C15 {

    static {
FuzzerInjectionPoint(11);
        this.e;
FuzzerInjectionPoint(12);
        super[v5.length];
FuzzerInjectionPoint(13);
        const v26 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

            0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

            0x06, 0x0D, 0x01, 0x7C, 0x00, 0x44, 0x00, 0x00, 0x00, 0x00,

            0x00, 0x00, 0x14, 0xC0, 0x0B, 0x07, 0x07, 0x01, 0x03, 0x77,

            0x67, 0x30, 0x03, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x01, 0x00,

        ])));
FuzzerInjectionPoint(20);
        const v27 = {};
FuzzerInjectionPoint(21);
        const v32 = {

            o(a30, a31) {
FuzzerInjectionPoint(23);
                let [] = a30;
FuzzerInjectionPoint(24);
                return a31;
FuzzerInjectionPoint(25);
            },

        };
FuzzerInjectionPoint(27);
        try {
FuzzerInjectionPoint(28);
            v32.o();
FuzzerInjectionPoint(29);
        } catch(e34) {
FuzzerInjectionPoint(30);
        }
FuzzerInjectionPoint(31);
        gc({ execution: "async", type: "major" });
FuzzerInjectionPoint(32);
    }

}
FuzzerInjectionPoint(34);
new C15();
FuzzerInjectionPoint(35);
const v38 = new C15();
FuzzerInjectionPoint(36);
new C15();
FuzzerInjectionPoint(37);
function f40() {
FuzzerInjectionPoint(38);
    function f41(a42, a43) {
FuzzerInjectionPoint(39);
        return 20672n;
FuzzerInjectionPoint(40);
        v9 = -536870912n;
FuzzerInjectionPoint(41);
        try {
FuzzerInjectionPoint(42);
            new f40();
FuzzerInjectionPoint(43);
        } catch(e45) {
FuzzerInjectionPoint(44);
        }
FuzzerInjectionPoint(45);
        return a43;
FuzzerInjectionPoint(46);
    }
FuzzerInjectionPoint(47);
    f41(v38, 65535n);
FuzzerInjectionPoint(48);
    return {};
FuzzerInjectionPoint(49);
}
FuzzerInjectionPoint(50);
let v48 = f40();
FuzzerInjectionPoint(51);
const v49 = [-865879.4747004735];
FuzzerInjectionPoint(52);
function f50() {
FuzzerInjectionPoint(53);
    const v52 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(54);
    v52.at();
FuzzerInjectionPoint(55);
    const v56 = { execution: "sync", type: -1671812276 };
FuzzerInjectionPoint(56);
    for (let v57 = 0; v57 < 5; v57++) {
FuzzerInjectionPoint(57);
        const v58 = v52[v57];
FuzzerInjectionPoint(58);
        v48--;
FuzzerInjectionPoint(59);
        [v58];
FuzzerInjectionPoint(60);
    }
FuzzerInjectionPoint(61);
    function f62(a63) {
FuzzerInjectionPoint(62);
        const v79 = {

            a: -4294967295,

            a: -163530867,

            ...v49,

            get f() {
FuzzerInjectionPoint(67);
            },

            set b(a66) {
FuzzerInjectionPoint(69);
                super[a66] = this;
FuzzerInjectionPoint(70);
                async function* f67(a68, a69) {
FuzzerInjectionPoint(71);
                    return a68;
FuzzerInjectionPoint(72);
                }
FuzzerInjectionPoint(73);
                f67();
FuzzerInjectionPoint(74);
                const v74 = ([-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0]).fill.call(4294967296);
FuzzerInjectionPoint(75);
                let v75 = new WebAssembly.Memory({ initial: 2, address: 'i32' });
FuzzerInjectionPoint(76);
                Object.defineProperty(super[v38 === v52], 9, { writable: true, enumerable: true, value: v48 });
FuzzerInjectionPoint(77);
                v74.toLocaleString();
FuzzerInjectionPoint(78);
            },

        };
FuzzerInjectionPoint(80);
        v79[0] = v79;
FuzzerInjectionPoint(81);
    }
FuzzerInjectionPoint(82);
    f62();
FuzzerInjectionPoint(83);
    try { new Symbol(); } catch (e) {}
FuzzerInjectionPoint(84);
    const v85 = new Uint8ClampedArray(1);
FuzzerInjectionPoint(85);
    ("function").lastIndexOf("match");
FuzzerInjectionPoint(86);
    v85[0] = v85;
FuzzerInjectionPoint(87);
}
FuzzerInjectionPoint(88);
f50();
FuzzerInjectionPoint(89);
f50();
FuzzerInjectionPoint(90);
%OptimizeMaglevOnNextCall(f50);
FuzzerInjectionPoint(91);
f50();