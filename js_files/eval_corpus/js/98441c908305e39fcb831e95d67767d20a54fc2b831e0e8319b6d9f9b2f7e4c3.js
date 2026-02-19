
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray(5);
FuzzerInjectionPoint(2);
v2.length;
FuzzerInjectionPoint(3);
v2.buffer;
FuzzerInjectionPoint(4);
const v8 = Symbol.iterator;
FuzzerInjectionPoint(5);
const v17 = {

    [v8]() {
FuzzerInjectionPoint(7);
        let v10 = 10;
FuzzerInjectionPoint(8);
        const v16 = {

            next() {
FuzzerInjectionPoint(10);
                v10--;
FuzzerInjectionPoint(11);
                const v14 = v10 == 0;
FuzzerInjectionPoint(12);
                return { done: v14 };
FuzzerInjectionPoint(13);
            },

        };
FuzzerInjectionPoint(15);
    },

};
FuzzerInjectionPoint(17);
new BigUint64Array(1024);
FuzzerInjectionPoint(18);
class C21 {

}
FuzzerInjectionPoint(20);
new C21(1024, 1407);
FuzzerInjectionPoint(21);
new C21(5, 1024);
FuzzerInjectionPoint(22);
const v25 = [53711,65536];
FuzzerInjectionPoint(23);
[536870912,4];
FuzzerInjectionPoint(24);
class C27 {

}
FuzzerInjectionPoint(26);
class C28 extends C27 {

}
FuzzerInjectionPoint(28);
const v30 = new Set();
FuzzerInjectionPoint(29);
function f31() {
FuzzerInjectionPoint(30);
    let [v32] = v30;
FuzzerInjectionPoint(31);
    const v33 = v30.add();
FuzzerInjectionPoint(32);
    const v49 = {

        p(a35, a36) {
FuzzerInjectionPoint(34);
            const v40 = {

                h: 5,

                ...v17,

                a: 128,

                __proto__: v25,

                o() {
FuzzerInjectionPoint(40);
                },

                set c(a39) {
FuzzerInjectionPoint(42);
                },

            };
FuzzerInjectionPoint(44);
            const t10 = {};
FuzzerInjectionPoint(45);
            t10.a = C27;
FuzzerInjectionPoint(46);
            const v42 = {};
FuzzerInjectionPoint(47);
            v42.a = C27;
FuzzerInjectionPoint(48);
            v42.a = C27;
FuzzerInjectionPoint(49);
        },

        [v33](a44, a45, a46, a47) {
FuzzerInjectionPoint(51);
            try {
FuzzerInjectionPoint(52);
            } catch(e48) {
FuzzerInjectionPoint(53);
            }
FuzzerInjectionPoint(54);
            return Set;
FuzzerInjectionPoint(55);
        },

    };
FuzzerInjectionPoint(57);
    v49["p"]("p");
FuzzerInjectionPoint(58);
    return f31;
FuzzerInjectionPoint(59);
}
FuzzerInjectionPoint(60);
const v52 = f31();
FuzzerInjectionPoint(61);
f31();
FuzzerInjectionPoint(62);
const v54 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(63);
function f55(a56, a57) {
FuzzerInjectionPoint(64);
    %OptimizeFunctionOnNextCall(v52);
FuzzerInjectionPoint(65);
    v52();
FuzzerInjectionPoint(66);
}
FuzzerInjectionPoint(67);
v54.toString = f55;
FuzzerInjectionPoint(68);
class C59 extends Set {

    [v54] = v54;

}