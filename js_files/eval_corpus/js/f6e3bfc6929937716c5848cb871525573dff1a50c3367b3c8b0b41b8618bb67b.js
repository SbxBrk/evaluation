
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 1.0;
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
    const v12 = {

        ...a4,

        ...a4,

        __proto__: a4,

        e: -792.9041697740275,

        8: v0,

        m(a6, a7) {
FuzzerInjectionPoint(10);
            let v5 = this;
FuzzerInjectionPoint(11);
            const t1 = v5.__proto__;
FuzzerInjectionPoint(12);
            t1.__proto__ = a7;
FuzzerInjectionPoint(13);
            ({"e":v5,} = v5);
FuzzerInjectionPoint(14);
            a6[a4] = a6?.g;
FuzzerInjectionPoint(15);
            try {
FuzzerInjectionPoint(16);
                v5.o(a6);
FuzzerInjectionPoint(17);
            } catch(e11) {
FuzzerInjectionPoint(18);
            }
FuzzerInjectionPoint(19);
            return a4;
FuzzerInjectionPoint(20);
        },

    };
FuzzerInjectionPoint(22);
    return v12;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
const v13 = f3(5.0);
FuzzerInjectionPoint(25);
const v14 = f3();
FuzzerInjectionPoint(26);
const v15 = f3();
FuzzerInjectionPoint(27);
[-14,-5,65537];
FuzzerInjectionPoint(28);
const v17 = [62368,-559694462,4096,-10,10,44465,-23796,-9007199254740992,30598];
FuzzerInjectionPoint(29);
function f18(a19, a20, a21, a22) {
FuzzerInjectionPoint(30);
    const v27 = {

        h: a22,

        8: v17,

        g: a21,

        set a(a24) {
FuzzerInjectionPoint(35);
            try {
FuzzerInjectionPoint(36);
                new f3(this);
FuzzerInjectionPoint(37);
            } catch(e26) {
FuzzerInjectionPoint(38);
            }
FuzzerInjectionPoint(39);
        },

        __proto__: a19,

        c: f3,

    };
FuzzerInjectionPoint(43);
    return v27;
FuzzerInjectionPoint(44);
}
FuzzerInjectionPoint(45);
const v28 = f18(v13, 5.0, f18);
FuzzerInjectionPoint(46);
f18(f18, v0, v14, v15);
FuzzerInjectionPoint(47);
5.0 ?? v15;
FuzzerInjectionPoint(48);
const v31 = v0--;
FuzzerInjectionPoint(49);
try {
FuzzerInjectionPoint(50);
    v15.m(v31, f18);
FuzzerInjectionPoint(51);
} catch(e33) {
FuzzerInjectionPoint(52);
}
FuzzerInjectionPoint(53);
f18(v28, -792.9041697740275, v17, v15);
FuzzerInjectionPoint(54);
[-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(55);
const v37 = [];
FuzzerInjectionPoint(56);
for (let v38 = 0; v38 < 100; v38++) {
FuzzerInjectionPoint(57);
    const v52 = {

        [v37]: 3.0,

        valueOf() {
FuzzerInjectionPoint(60);
            try { this.reverse(); } catch (e) {}
FuzzerInjectionPoint(61);
            function f44() {
FuzzerInjectionPoint(62);
                let v46 = 0;
FuzzerInjectionPoint(63);
                do {
FuzzerInjectionPoint(64);
                    Math.f = v46;
FuzzerInjectionPoint(65);
                    v46++;
FuzzerInjectionPoint(66);
                } while (v46 < 1)
FuzzerInjectionPoint(67);
            }
FuzzerInjectionPoint(68);
            f44();
FuzzerInjectionPoint(69);
        },

    };
FuzzerInjectionPoint(71);
    v52.valueOf(v52, v52);
FuzzerInjectionPoint(72);
}