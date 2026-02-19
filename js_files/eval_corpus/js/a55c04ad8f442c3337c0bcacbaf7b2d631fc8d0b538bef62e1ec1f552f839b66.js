
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    Math.cosh();

    gc({});

    const v19 = {

        h: -4294967296,

        [2.546988339118988e+306]: -58707,

        get a() {
FuzzerInjectionPoint(8);
            let v10 = arguments;
FuzzerInjectionPoint(9);
            v10 >>>= v10;
FuzzerInjectionPoint(10);
            return v10;
FuzzerInjectionPoint(11);
        },

        set c(a12) {
FuzzerInjectionPoint(13);
            a12 = -4294967296;
FuzzerInjectionPoint(14);
            let v13 = new WebAssembly.Memory({ initial: 3, address: 'i32' });
FuzzerInjectionPoint(15);
            const v15 = Symbol.toPrimitive;
FuzzerInjectionPoint(16);
            const v18 = {

                [v15]() {
FuzzerInjectionPoint(18);
                    const v17 = %WasmStruct();
FuzzerInjectionPoint(19);
                    Symbol.__proto__ = v17;
FuzzerInjectionPoint(20);
                    return -58707;
FuzzerInjectionPoint(21);
                },

            };
FuzzerInjectionPoint(23);
        },

    };
FuzzerInjectionPoint(25);
    return v19;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
f0();
FuzzerInjectionPoint(28);
const v21 = f0();
FuzzerInjectionPoint(29);
f0();

function f23() {
FuzzerInjectionPoint(31);
    return v21;
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
[-3,-7];
FuzzerInjectionPoint(34);
[-14,-539152936,268435439,2048534986,-2147483649,-8664,1898372432,14306];

[5,9,7,-2,536870887,-5052973,9007199254740992,1073741824];
FuzzerInjectionPoint(36);
new BigInt64Array(1000);
FuzzerInjectionPoint(37);
new Uint8ClampedArray(9);
FuzzerInjectionPoint(38);
new BigInt64Array(16);
FuzzerInjectionPoint(39);
function f36() {
FuzzerInjectionPoint(40);
    return f36;
FuzzerInjectionPoint(41);
}
FuzzerInjectionPoint(42);
const v37 = f36();
FuzzerInjectionPoint(43);
f36();

/(?:ab)?/mdvgy;
FuzzerInjectionPoint(45);
/(bW)/uds;
FuzzerInjectionPoint(46);
/05[\xf0\x9f\x92\xa9-\xf4\x8f\xbf\xbf](?<!a)a\s+/ug;
FuzzerInjectionPoint(47);
function F44(a46) {
FuzzerInjectionPoint(48);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(49);
    function f47(a48) {
FuzzerInjectionPoint(50);
    }
FuzzerInjectionPoint(51);
}
FuzzerInjectionPoint(52);
class C49 {

    static p(a51, a52) {
FuzzerInjectionPoint(54);
    }

    static n(a54, a55) {
FuzzerInjectionPoint(56);
        class C56 extends F44 {

        }
FuzzerInjectionPoint(58);
    }

}
FuzzerInjectionPoint(60);
const v62 = {

    get g() {
FuzzerInjectionPoint(62);
        const v58 = {};
FuzzerInjectionPoint(63);
        const v59 = {};
FuzzerInjectionPoint(64);
        const t2 = {};
FuzzerInjectionPoint(65);
        t2.f = C49;
FuzzerInjectionPoint(66);
        const v61 = {};
FuzzerInjectionPoint(67);
    },

};
FuzzerInjectionPoint(69);
function f64(a65) {

    const v66 = {};
FuzzerInjectionPoint(71);
}
FuzzerInjectionPoint(72);
const v67 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(73);
function f68(a69, a70) {
FuzzerInjectionPoint(74);
    v37();
FuzzerInjectionPoint(75);
}
FuzzerInjectionPoint(76);
v67.toString = f68;
FuzzerInjectionPoint(77);
class C72 extends Set {

    [v67] = v67;

}