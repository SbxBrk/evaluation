
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    get c() {
FuzzerInjectionPoint(3);
        let e = this;
FuzzerInjectionPoint(4);
        const v4 = (a5, a6) => {
FuzzerInjectionPoint(5);
            NaN[1] = a5;
FuzzerInjectionPoint(6);
            C1.cosh(this);
FuzzerInjectionPoint(7);
            a6 + (this ?? 128);
FuzzerInjectionPoint(8);
            return e;
FuzzerInjectionPoint(9);
        };
FuzzerInjectionPoint(10);
        return C1;
FuzzerInjectionPoint(11);
    }

}
FuzzerInjectionPoint(13);
new C1();
FuzzerInjectionPoint(14);
new C1();
FuzzerInjectionPoint(15);
const v13 = new C1();
FuzzerInjectionPoint(16);
class C17 {

    1548;

    127 = v13;

    static #o(a19, a20) {
FuzzerInjectionPoint(20);
        const v21 = new C1();
FuzzerInjectionPoint(21);
        super.f = v21;
FuzzerInjectionPoint(22);
    }

    static set a(a23) {
FuzzerInjectionPoint(24);
        function f24() {
FuzzerInjectionPoint(25);
            const v28 = {

                ["1000"]: "1000",

                set e(a27) {
FuzzerInjectionPoint(28);
                },

            };
FuzzerInjectionPoint(30);
        }
FuzzerInjectionPoint(31);
        function F29(a31, a32) {
FuzzerInjectionPoint(32);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(33);
        }
FuzzerInjectionPoint(34);
        new F29(f24);
FuzzerInjectionPoint(35);
        try {
FuzzerInjectionPoint(36);
        } catch(e34) {
FuzzerInjectionPoint(37);
        }
FuzzerInjectionPoint(38);
    }

}
FuzzerInjectionPoint(40);
const v35 = new C17();
FuzzerInjectionPoint(41);
class C38 {

    static 14 = 4096n;

    [4096n];

}
FuzzerInjectionPoint(45);
const v39 = new C38();
FuzzerInjectionPoint(46);
function f40() {
FuzzerInjectionPoint(47);
    return v35;
FuzzerInjectionPoint(48);
}
FuzzerInjectionPoint(49);
const v43 = Array(2175);
FuzzerInjectionPoint(50);
function f44() {
FuzzerInjectionPoint(51);
    const v45 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(52);
    for (let v46 = 0; v46 < 5; v46++) {
FuzzerInjectionPoint(53);
        v43.length ||= 2175;
FuzzerInjectionPoint(54);
        v39.a = v46;
FuzzerInjectionPoint(55);
        Object.defineProperty(v45, -2, { get: Array, set: f40 });
FuzzerInjectionPoint(56);
        const v47 = !v45;
FuzzerInjectionPoint(57);
        const v48 = [4,1173984359,-65537,536870888,-37483,2147483647,2028191938];
FuzzerInjectionPoint(58);
        const v51 = new Proxy(v48, {});
FuzzerInjectionPoint(59);
        class C52 {

        }
FuzzerInjectionPoint(61);
        C52.isPrototypeOf(v51);
FuzzerInjectionPoint(62);
        [-53112,128,19342,3,268435439,6,9223372036854775807];
FuzzerInjectionPoint(63);
        [4096,6,44652];
FuzzerInjectionPoint(64);
        [1073741825,9007199254740990,11265,60010,-57160,1000,3,0];
FuzzerInjectionPoint(65);
        new ArrayBuffer(v46, ArrayBuffer);
FuzzerInjectionPoint(66);
        const v59 = v45[v46];
FuzzerInjectionPoint(67);
        const v60 = v59 != v59;
FuzzerInjectionPoint(68);
        [-9007199254740992,1000,0,9];
FuzzerInjectionPoint(69);
        v60 || v47;
FuzzerInjectionPoint(70);
    }
FuzzerInjectionPoint(71);
}
FuzzerInjectionPoint(72);
f44();
FuzzerInjectionPoint(73);
f44();
FuzzerInjectionPoint(74);
%OptimizeMaglevOnNextCall(f44);
FuzzerInjectionPoint(75);
function f65() {
FuzzerInjectionPoint(76);
    ({}).a;
FuzzerInjectionPoint(77);
}
FuzzerInjectionPoint(78);
f44();