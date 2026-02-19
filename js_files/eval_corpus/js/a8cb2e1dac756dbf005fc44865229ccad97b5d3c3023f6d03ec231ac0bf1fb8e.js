
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5) {
FuzzerInjectionPoint(2);
    const v13 = {

        e: 712021.7616334248,

        b: a5,

        2121: a5,

        [a4]: 712021.7616334248,

        [4.0]: -2.0,

        h: 712021.7616334248,

        set d(a7) {
FuzzerInjectionPoint(10);
            const v8 = a7?.f;
FuzzerInjectionPoint(11);
            try {
FuzzerInjectionPoint(12);
                super.valueOf(v8, a5, a7);
FuzzerInjectionPoint(13);
            } catch(e10) {
FuzzerInjectionPoint(14);
            }
FuzzerInjectionPoint(15);
            this[Symbol.matchAll] = v8;
FuzzerInjectionPoint(16);
        },

    };
FuzzerInjectionPoint(18);
    return v13;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const v15 = f3(-2.0, f3(4.0, 712021.7616334248));
FuzzerInjectionPoint(21);
const v16 = f3(712021.7616334248, 4.0);
FuzzerInjectionPoint(22);
class C17 {

    static set h(a19) {
FuzzerInjectionPoint(24);
        function f20(a21) {
FuzzerInjectionPoint(25);
            return a21;
FuzzerInjectionPoint(26);
        }
FuzzerInjectionPoint(27);
        class C22 extends f20 {

            static 4 = this;

            static [-1] = f20;

            static [v16];

        }
FuzzerInjectionPoint(32);
    }

    constructor(a24, a25) {
FuzzerInjectionPoint(34);
        this[1] = f3;
FuzzerInjectionPoint(35);
        a25 = v15;
FuzzerInjectionPoint(36);
        v15[Symbol.asyncIterator];
FuzzerInjectionPoint(37);
    }

}
FuzzerInjectionPoint(39);
new C17(4.0, v16);
FuzzerInjectionPoint(40);
new C17(712021.7616334248, 4.0);
FuzzerInjectionPoint(41);
new C17(4.0, -2.0);
FuzzerInjectionPoint(42);
new Uint8ClampedArray(1024);
FuzzerInjectionPoint(43);
new BigUint64Array(1024);
FuzzerInjectionPoint(44);
new Int16Array(14);
FuzzerInjectionPoint(45);
function f44() {
FuzzerInjectionPoint(46);
    return 140446118n;
FuzzerInjectionPoint(47);
}
FuzzerInjectionPoint(48);
Symbol.iterator;
FuzzerInjectionPoint(49);
f44[v16];
FuzzerInjectionPoint(50);
const v48 = [-1.242196044287112e+308,4.0,434.6231770901745,0.5493707994037648,NaN,-3.0,-1000.0,1000000000000.0,2.335880298108661,-2.2250738585072014e-308];
FuzzerInjectionPoint(51);
try { v48.copyWithin(); } catch (e) {}
FuzzerInjectionPoint(52);
[0.45632797780062984];
FuzzerInjectionPoint(53);
const v51 = [1e-15];
FuzzerInjectionPoint(54);
v51[0] = v51;
FuzzerInjectionPoint(55);
function f52(a53, a54, a55) {
FuzzerInjectionPoint(56);
    ~Math.cosh(f52);
FuzzerInjectionPoint(57);
    return f52;
FuzzerInjectionPoint(58);
}
FuzzerInjectionPoint(59);
%OptimizeFunctionOnNextCall(f52());
FuzzerInjectionPoint(60);
f52();
FuzzerInjectionPoint(61);
const v67 = 65535n >> 65535n;
FuzzerInjectionPoint(62);
function f69() {
FuzzerInjectionPoint(63);
}
FuzzerInjectionPoint(64);
class C70 extends f69 {

}
FuzzerInjectionPoint(66);
const v72 = new BigUint64Array();
FuzzerInjectionPoint(67);
Float32Array.e = 1024;
FuzzerInjectionPoint(68);
class C74 {

}
FuzzerInjectionPoint(70);
try { new C74(); } catch (e) {}
FuzzerInjectionPoint(71);
function f76() {
FuzzerInjectionPoint(72);
    class C77 {

    }
FuzzerInjectionPoint(74);
    let v78 = -43764n;
FuzzerInjectionPoint(75);
    v78 + v78;
FuzzerInjectionPoint(76);
    class C80 {

    }
FuzzerInjectionPoint(78);
    try { C80.apply(1518196579n, C77); } catch (e) {}
FuzzerInjectionPoint(79);
    function f82() {
FuzzerInjectionPoint(80);
    }
FuzzerInjectionPoint(81);
    function f83() {
FuzzerInjectionPoint(82);
        C70[16] = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(83);
        ({"buffer":v78,"byteOffset":C74,"length":C77,} = v72);
FuzzerInjectionPoint(84);
        const v86 = [];
FuzzerInjectionPoint(85);
        const v87 = Reflect.construct(f82, v86, Float32Array);
FuzzerInjectionPoint(86);
        v87.d = v87;
FuzzerInjectionPoint(87);
        for (let v88 = 0; v88 < 5; v88++) {
FuzzerInjectionPoint(88);
            C80.a = v88;
FuzzerInjectionPoint(89);
        }
FuzzerInjectionPoint(90);
        let v90 = new WebAssembly.Global({ value: "f64", mutable: true }, 0.017104143499885538);
FuzzerInjectionPoint(91);
        for (let v91 = 0; v91 < 32; v91++) {
FuzzerInjectionPoint(92);
            v86["p" + v67] = v91;
FuzzerInjectionPoint(93);
        }
FuzzerInjectionPoint(94);
    }
FuzzerInjectionPoint(95);
    f83.prototype;
FuzzerInjectionPoint(96);
    f83();
FuzzerInjectionPoint(97);
    %OptimizeMaglevOnNextCall(f83);
FuzzerInjectionPoint(98);
}
FuzzerInjectionPoint(99);
f76();
FuzzerInjectionPoint(100);
const v97 = f76();
FuzzerInjectionPoint(101);
v97 ?? v97;
FuzzerInjectionPoint(102);
f76();