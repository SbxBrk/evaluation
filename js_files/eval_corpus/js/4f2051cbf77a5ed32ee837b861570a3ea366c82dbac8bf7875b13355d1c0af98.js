
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v17 = {

        ..."atan",

        set d(a5) {
FuzzerInjectionPoint(5);
            let v6 = 0;
FuzzerInjectionPoint(6);
            do {
FuzzerInjectionPoint(7);
                const v10 = -3 << -3;
FuzzerInjectionPoint(8);
                a5 / 536870912;
FuzzerInjectionPoint(9);
                Math.pow(-3, v10);
FuzzerInjectionPoint(10);
                -a5;
FuzzerInjectionPoint(11);
                v6++;
FuzzerInjectionPoint(12);
            } while (v6 < 1)
FuzzerInjectionPoint(13);
        },

    };
FuzzerInjectionPoint(15);
    return v17;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v18 = f0();
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);
const v20 = f0();
FuzzerInjectionPoint(20);
class C21 extends f0 {

    constructor(a23, a24) {
FuzzerInjectionPoint(22);
        super();
FuzzerInjectionPoint(23);
        for (let v25 = 0; v25 < 100; v25++) {
FuzzerInjectionPoint(24);
            f0();
FuzzerInjectionPoint(25);
        }
FuzzerInjectionPoint(26);
        delete a23[a23];
FuzzerInjectionPoint(27);
    }

    static #e = f0;

}
FuzzerInjectionPoint(30);
const v29 = new C21(v20, v20);
FuzzerInjectionPoint(31);
new C21(v29, v18);
FuzzerInjectionPoint(32);
const v31 = [-263635711,54939,9007199254740991];
FuzzerInjectionPoint(33);
const v32 = [13,13,15,-9223372036854775807,8,7,10000,64,15];
FuzzerInjectionPoint(34);
class C33 {

    static {
FuzzerInjectionPoint(36);
        if (v31 == v32) {
FuzzerInjectionPoint(37);
        } else {
FuzzerInjectionPoint(38);
        }
FuzzerInjectionPoint(39);
    }

    constructor(a37, a38) {
FuzzerInjectionPoint(41);
        const v40 = Symbol.iterator;
FuzzerInjectionPoint(42);
        const v45 = {

            [v40]() {
FuzzerInjectionPoint(44);
                const v44 = {

                    next() {
FuzzerInjectionPoint(46);
                        const v43 = {};
FuzzerInjectionPoint(47);
                    },

                };
FuzzerInjectionPoint(49);
            },

        };
FuzzerInjectionPoint(51);
    }

}
FuzzerInjectionPoint(53);
const v47 = {};
FuzzerInjectionPoint(54);
gc(f0);