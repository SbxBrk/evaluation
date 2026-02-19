
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    static g = 64;

    static h;

    #c = -2;

    constructor(a5) {
FuzzerInjectionPoint(6);
        ({"c":a5,} = this);
FuzzerInjectionPoint(7);
        function F6(a8) {
FuzzerInjectionPoint(8);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
            this.g = 64;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        new F6(-128);
FuzzerInjectionPoint(12);
        new F6(64);
FuzzerInjectionPoint(13);
        new F6(-128);
FuzzerInjectionPoint(14);
    }

}
FuzzerInjectionPoint(16);
new C3(-2);
FuzzerInjectionPoint(17);
new C3(-2);
FuzzerInjectionPoint(18);
new C3(64);
FuzzerInjectionPoint(19);
const v17 = new Int32Array(3217);
FuzzerInjectionPoint(20);
new Float64Array(4);
FuzzerInjectionPoint(21);
new Int32Array(1024);
FuzzerInjectionPoint(22);
const v32 = {

    set c(a26) {
FuzzerInjectionPoint(24);
    },

    value: 4,

    set g(a28) {
FuzzerInjectionPoint(27);
    },

    set a(a30) {
FuzzerInjectionPoint(29);
    },

    get a() {
FuzzerInjectionPoint(31);
        return 647512162n;
FuzzerInjectionPoint(32);
    },

};
FuzzerInjectionPoint(34);
try {
FuzzerInjectionPoint(35);
    new Float64Array(v17);
FuzzerInjectionPoint(36);
} catch(e34) {
FuzzerInjectionPoint(37);
}
FuzzerInjectionPoint(38);
let v35 = new WebAssembly.Tag({parameters: ["i64", "f64", "i64", "i64", "i64"]});
FuzzerInjectionPoint(39);
const v36 = [16,-9007199254740991,268435440,-43214,1751605062];
FuzzerInjectionPoint(40);
let v38 = -4.783644909727003;
FuzzerInjectionPoint(41);
function f39(a40, a41, a42) {
FuzzerInjectionPoint(42);
    const v47 = {

        n(a44, a45) {
FuzzerInjectionPoint(44);
            ++v38;
FuzzerInjectionPoint(45);
            return a40;
FuzzerInjectionPoint(46);
        },

    };
FuzzerInjectionPoint(48);
    return f39;
FuzzerInjectionPoint(49);
}
FuzzerInjectionPoint(50);
new WeakMap();
FuzzerInjectionPoint(51);
delete v36?.length;
FuzzerInjectionPoint(52);
try {
FuzzerInjectionPoint(53);
} catch(e51) {
FuzzerInjectionPoint(54);
}
FuzzerInjectionPoint(55);
try {
FuzzerInjectionPoint(56);
const t0 = "MIN_VALUE";
FuzzerInjectionPoint(57);
t0();
FuzzerInjectionPoint(58);
} catch (e) {}
FuzzerInjectionPoint(59);
try {
FuzzerInjectionPoint(60);
    Array(-528554142);
FuzzerInjectionPoint(61);
} catch(e57) {
FuzzerInjectionPoint(62);
}
FuzzerInjectionPoint(63);
[];
FuzzerInjectionPoint(64);
let v59 = /7[\cA](?<a>(?<b>(?<c>(?<d>.).).).)+/udgi;
FuzzerInjectionPoint(65);
v59 &= v59;
FuzzerInjectionPoint(66);
function f61() {
FuzzerInjectionPoint(67);
    return Uint8ClampedArray;
FuzzerInjectionPoint(68);
}
FuzzerInjectionPoint(69);
class C63 {

}
FuzzerInjectionPoint(71);
new C63();
FuzzerInjectionPoint(72);
`4294967295${647512162n}1073741824${f61}bdP`;
FuzzerInjectionPoint(73);
gc({});