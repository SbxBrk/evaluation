
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    Int32Array.prototype = Int32Array;
FuzzerInjectionPoint(3);
    class C2 {

        set e(a4) {
FuzzerInjectionPoint(5);
            a4?.[C2];
FuzzerInjectionPoint(6);
            Object.defineProperty(this, "e", { writable: true, enumerable: true, set: f0 });
FuzzerInjectionPoint(7);
            function F6(a8, a9) {
FuzzerInjectionPoint(8);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
                this.h = a8;
FuzzerInjectionPoint(10);
                this.f = a8;
FuzzerInjectionPoint(11);
                this.c = this;
FuzzerInjectionPoint(12);
            }
FuzzerInjectionPoint(13);
            new F6(a4, f0);
FuzzerInjectionPoint(14);
            const v11 = new F6(a4, C2);
FuzzerInjectionPoint(15);
            new F6(v11, Int32Array);
FuzzerInjectionPoint(16);
        }

    }
FuzzerInjectionPoint(18);
    function f15() {
FuzzerInjectionPoint(19);
        const v20 = {

            p(a17, a18) {
FuzzerInjectionPoint(21);
                let v19 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(22);
                return v19;
FuzzerInjectionPoint(23);
            },

        };
FuzzerInjectionPoint(25);
        v20["p"]().constructor;
FuzzerInjectionPoint(26);
        const v25 = {

            get f() {
FuzzerInjectionPoint(28);
                return this;
FuzzerInjectionPoint(29);
            },

        };
FuzzerInjectionPoint(31);
        return f15;
FuzzerInjectionPoint(32);
    }
FuzzerInjectionPoint(33);
    const v26 = f15();
FuzzerInjectionPoint(34);
    const v27 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(35);
    function f28(a29, a30) {
FuzzerInjectionPoint(36);
        %OptimizeFunctionOnNextCall(v26);
FuzzerInjectionPoint(37);
        v26();
FuzzerInjectionPoint(38);
    }
FuzzerInjectionPoint(39);
    v27.toString = f28;
FuzzerInjectionPoint(40);
    const v45 = {

        p(a34, a35) {
FuzzerInjectionPoint(42);
            try { a35("-1403654223", a35, "-1403654223", a34, a34); } catch (e) {}
FuzzerInjectionPoint(43);
            const v40 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

                0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

                0x06, 0x15, 0x02, 0x7C, 0x00, 0x44, 0x00, 0x00, 0x00, 0x00,

                0x00, 0x00, 0x14, 0xC0, 0x0B, 0x7D, 0x00, 0x43, 0x24, 0x3A,

                0x0F, 0x3F, 0x0B, 0x07, 0x0D, 0x02, 0x03, 0x77, 0x67, 0x30,

                0x03, 0x00, 0x03, 0x77, 0x67, 0x31, 0x03, 0x01, 0x09, 0x01,

                0x00, 0x0A, 0x01, 0x00,

            ])));
FuzzerInjectionPoint(52);
            return -43;
FuzzerInjectionPoint(53);
            const v42 = [a34,2147483648];
FuzzerInjectionPoint(54);
            Reflect.apply(("-1403654223").slice, a35, v42);
FuzzerInjectionPoint(55);
            return a34;
FuzzerInjectionPoint(56);
        },

        f: "-1403654223",

        ..."-1403654223",

        e: "-1403654223",

        a: 2147483648,

        10: "-1403654223",

    };
FuzzerInjectionPoint(63);
    const v46 = %WasmArray();
FuzzerInjectionPoint(64);
    try {
FuzzerInjectionPoint(65);
        C2.valueOf(f0, v46);
FuzzerInjectionPoint(66);
    } catch(e48) {
FuzzerInjectionPoint(67);
    }
FuzzerInjectionPoint(68);
    return v45;
FuzzerInjectionPoint(69);
}
FuzzerInjectionPoint(70);
f0();
FuzzerInjectionPoint(71);
f0();
FuzzerInjectionPoint(72);
/\1\2(a(?:\1(b\1\2))\2)\1/mudsg;
FuzzerInjectionPoint(73);
/xyz{0,1}?/mdvgiy;
FuzzerInjectionPoint(74);
[450122.36831079284,-0.0,2.2250738585072014e-308,0.4302527629462085,-954.397622775676,-560.0669954145585,0.9298855601780123,-37.49175277404265,2.2250738585072014e-308];
FuzzerInjectionPoint(75);
[2.2250738585072014e-308,-7.374177967213839,-5.0,0.3677280802485584,-995.185291219298,5.0,492928.97144930204,-4.3141498873296044e+307,-0.8545994847328018];
FuzzerInjectionPoint(76);
[-1.4442330414519395e+308,1.5475536644568007e+308,-7.5299378790351295,886.7915871170428,-0.0,2.220446049250313e-16,576.5723771023493];
FuzzerInjectionPoint(77);
[9,257];
FuzzerInjectionPoint(78);
[1024,-9007199254740992,-9007199254740991,536870889];
FuzzerInjectionPoint(79);
[-2,1160673844,4294967296,-2147483648,1353302368,536870912];
FuzzerInjectionPoint(80);
new Uint8Array(1073741824);
FuzzerInjectionPoint(81);
class C62 {

    m(a64) {
FuzzerInjectionPoint(83);
        function f65(a66, a67) {
FuzzerInjectionPoint(84);
            return a67;
FuzzerInjectionPoint(85);
        }
FuzzerInjectionPoint(86);
        const v71 = new Worker(f65, { type: "function" });
FuzzerInjectionPoint(87);
        return v71;
FuzzerInjectionPoint(88);
    }

}
FuzzerInjectionPoint(90);
const v72 = [-179.8997838774976,-1e-15,0.5319390361255258,556868.8326160884,-1000.0,2.220446049250313e-16,1000000000000.0,485343.5487890332,1.7976931348623157e+308];
FuzzerInjectionPoint(91);
const v73 = %WasmArray();
FuzzerInjectionPoint(92);
try { v72.sort(v73); } catch (e) {}