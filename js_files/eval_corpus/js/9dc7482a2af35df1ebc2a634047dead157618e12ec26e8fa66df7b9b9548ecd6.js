
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int8Array(7);
FuzzerInjectionPoint(2);
7 & 7;
FuzzerInjectionPoint(3);
class C4 {

}
FuzzerInjectionPoint(5);
const v9 = new SharedArrayBuffer(2018, { maxByteLength: 2018 });
FuzzerInjectionPoint(6);
new Uint16Array(v9);
FuzzerInjectionPoint(7);
const v14 = new Int16Array(1);
FuzzerInjectionPoint(8);
const v17 = new BigUint64Array(5);
FuzzerInjectionPoint(9);
function F18(a20, a21) {
FuzzerInjectionPoint(10);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(11);
    this.d = a20;
FuzzerInjectionPoint(12);
    this.b = a20;
FuzzerInjectionPoint(13);
    this.growable = v17;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
new F18(Int16Array, 1);
FuzzerInjectionPoint(16);
const v23 = new F18(v2, 5);
FuzzerInjectionPoint(17);
new F18(v2, F18, v14, v23, Int16Array);
FuzzerInjectionPoint(18);
function f25() {
FuzzerInjectionPoint(19);
    const v26 = [31736,-61487,-27555,2147483649,129,10000,-1250382391,9223372036854775807,63100,58807];
FuzzerInjectionPoint(20);
    class C27 {

    }
FuzzerInjectionPoint(22);
    const v30 = 9007199254740992n * 9007199254740992n;
FuzzerInjectionPoint(23);
    class C31 {

        static [v30] = 802548760n;

    }
FuzzerInjectionPoint(26);
    for (let v32 = 0; v32 < 5; v32++) {
FuzzerInjectionPoint(27);
        v32 > v32;
FuzzerInjectionPoint(28);
        class C34 {

            toString() {
FuzzerInjectionPoint(30);
                super[this];
FuzzerInjectionPoint(31);
            }

        }
FuzzerInjectionPoint(33);
        v32++;
FuzzerInjectionPoint(34);
        ~v32;
FuzzerInjectionPoint(35);
        const v39 = v26[v32];
FuzzerInjectionPoint(36);
        v39 | v39;
FuzzerInjectionPoint(37);
        let v41 = v39 || v39;
FuzzerInjectionPoint(38);
        v41++;
FuzzerInjectionPoint(39);
        v39 || v39;
FuzzerInjectionPoint(40);
    }
FuzzerInjectionPoint(41);
    return {};
FuzzerInjectionPoint(42);
}
FuzzerInjectionPoint(43);
f25(f25());
FuzzerInjectionPoint(44);
%OptimizeMaglevOnNextCall(f25);
FuzzerInjectionPoint(45);
f25();
FuzzerInjectionPoint(46);
function f50(a51, a52) {
FuzzerInjectionPoint(47);
    const v55 = {

        set a(a54) {
FuzzerInjectionPoint(49);
        },

        ...-2147483647,

        d: a52,

        ...a52,

    };
FuzzerInjectionPoint(54);
    return v55;
FuzzerInjectionPoint(55);
}
FuzzerInjectionPoint(56);
f50(-837982577, -837982577);
FuzzerInjectionPoint(57);
f50(-837982577, 2018);