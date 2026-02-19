
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 16;
FuzzerInjectionPoint(2);
class C3 {

    get b() {
FuzzerInjectionPoint(4);
    }

    [v1] = v1;

    e;

    #d = 45643;

}
FuzzerInjectionPoint(9);
new C3();
FuzzerInjectionPoint(10);
class C6 {

    [C3] = v1;

}
FuzzerInjectionPoint(13);
new C6();
FuzzerInjectionPoint(14);
new C6();
FuzzerInjectionPoint(15);
const v9 = new C6();
FuzzerInjectionPoint(16);
const v10 = new C3();
FuzzerInjectionPoint(17);
new C3();
FuzzerInjectionPoint(18);
class C15 {

    static 18 = 9;

    static #e = v10;

    constructor(a17, a18, a19, a20) {
FuzzerInjectionPoint(22);
        try {
FuzzerInjectionPoint(23);
            v10[10] = a20;
FuzzerInjectionPoint(24);
            -Infinity;
FuzzerInjectionPoint(25);
            Math.asinh();
FuzzerInjectionPoint(26);
            super.repeat();
FuzzerInjectionPoint(27);
        } catch(e25) {
FuzzerInjectionPoint(28);
        }
FuzzerInjectionPoint(29);
    }

    o(a27, a28, a29, a30) {
FuzzerInjectionPoint(31);
        let v26 = this;
FuzzerInjectionPoint(32);
        ({"e":v26,...v1} = a29);
FuzzerInjectionPoint(33);
    }

    [-1] = -1;

}
FuzzerInjectionPoint(36);
v9.g;
FuzzerInjectionPoint(37);
[-128,15,-4294967296,536870912,50586,-45964,913632269,-527617339,-16];
FuzzerInjectionPoint(38);
[-4];
FuzzerInjectionPoint(39);
[-5,1188067094,257,255,-9223372036854775807,512,16];
FuzzerInjectionPoint(40);
gc({ execution: "sync", type: "major" });
FuzzerInjectionPoint(41);
new C15(129, 129, 129, 415384530);
FuzzerInjectionPoint(42);
const v41 = new C15(45643, 129, -1, C3);
FuzzerInjectionPoint(43);
new C15(415384530, v1, 415384530, v41);
FuzzerInjectionPoint(44);
class C45 {

    static g = 64;

    static h;

    #c = -2;

    constructor(a47) {
FuzzerInjectionPoint(49);
        function F48(a50) {
FuzzerInjectionPoint(50);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(51);
        }
FuzzerInjectionPoint(52);
    }

}
FuzzerInjectionPoint(54);
new C45(-2);
FuzzerInjectionPoint(55);
new C45(-2);
FuzzerInjectionPoint(56);
new C45(64);
FuzzerInjectionPoint(57);
const v56 = new Int32Array(3217);
FuzzerInjectionPoint(58);
new Float64Array(4);
FuzzerInjectionPoint(59);
new Int32Array(1024);
FuzzerInjectionPoint(60);
const v69 = {

    set c(a63) {
FuzzerInjectionPoint(62);
    },

    value: 4,

    set g(a65) {
FuzzerInjectionPoint(65);
    },

    set a(a67) {
FuzzerInjectionPoint(67);
    },

    get a() {
FuzzerInjectionPoint(69);
        return this;
FuzzerInjectionPoint(70);
    },

};
FuzzerInjectionPoint(72);
try {
FuzzerInjectionPoint(73);
    Float64Array(v56);
FuzzerInjectionPoint(74);
} catch(e71) {
FuzzerInjectionPoint(75);
}
FuzzerInjectionPoint(76);
let v72 = new WebAssembly.Tag({parameters: ["i64", "f64", "i64", "i64", "i64"]});
FuzzerInjectionPoint(77);
const v73 = [16,-9007199254740991,268435440,-43214,1751605062];
FuzzerInjectionPoint(78);
let v75 = -4.783644909727003;
FuzzerInjectionPoint(79);
function f76(a77, a78, a79) {
FuzzerInjectionPoint(80);
    const v84 = {

        n(a81, a82) {
FuzzerInjectionPoint(82);
            ++v75;
FuzzerInjectionPoint(83);
            return a78;
FuzzerInjectionPoint(84);
        },

    };
FuzzerInjectionPoint(86);
    return 64;
FuzzerInjectionPoint(87);
}
FuzzerInjectionPoint(88);
new WeakMap();
FuzzerInjectionPoint(89);
delete v73?.length;
FuzzerInjectionPoint(90);
try {
FuzzerInjectionPoint(91);
} catch(e87) {
FuzzerInjectionPoint(92);
}
FuzzerInjectionPoint(93);
try {
FuzzerInjectionPoint(94);
const t0 = "MIN_VALUE";
FuzzerInjectionPoint(95);
t0();
FuzzerInjectionPoint(96);
} catch (e) {}
FuzzerInjectionPoint(97);
try {
FuzzerInjectionPoint(98);
    Array(-528554142);
FuzzerInjectionPoint(99);
} catch(e93) {
FuzzerInjectionPoint(100);
}
FuzzerInjectionPoint(101);
[];
FuzzerInjectionPoint(102);
let v95 = /7[\cA](?<a>(?<b>(?<c>(?<d>.).).).)+/udgi;
FuzzerInjectionPoint(103);
v95 &= v95;