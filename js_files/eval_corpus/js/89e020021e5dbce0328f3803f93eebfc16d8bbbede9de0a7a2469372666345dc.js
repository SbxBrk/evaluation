
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array(1000);
FuzzerInjectionPoint(2);
const v5 = new BigUint64Array(652);
FuzzerInjectionPoint(3);
const v8 = new Uint16Array(236, v5, Uint16Array);
FuzzerInjectionPoint(4);
[v8];
FuzzerInjectionPoint(5);
[652];
FuzzerInjectionPoint(6);
[v2,v5,v2,236];
FuzzerInjectionPoint(7);
function f15() {
FuzzerInjectionPoint(8);
    const v26 = {

        m(a20, a21) {
FuzzerInjectionPoint(10);
            let v24 = -1242605751;
FuzzerInjectionPoint(11);
            v24++;
FuzzerInjectionPoint(12);
            return v24;
FuzzerInjectionPoint(13);
        },

    };
FuzzerInjectionPoint(15);
    v26.e = v26;
FuzzerInjectionPoint(16);
    return v26;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f15();
FuzzerInjectionPoint(19);
function f28() {
FuzzerInjectionPoint(20);
    function F29(a31, a32, a33) {
FuzzerInjectionPoint(21);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f15[Symbol] = f28;
FuzzerInjectionPoint(25);
("undefined").fontcolor();
FuzzerInjectionPoint(26);
const v38 = new Date();
FuzzerInjectionPoint(27);
v38.getMonth();
FuzzerInjectionPoint(28);
class C42 {

    constructor(a44, a45) {
FuzzerInjectionPoint(30);
        super.e *= ({ __proto__: this })[268435440n];
FuzzerInjectionPoint(31);
    }

}
FuzzerInjectionPoint(33);
new C42(12668n, 268435440n);
FuzzerInjectionPoint(34);
const v51 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(35);
const v53 = [-1000000.0];
FuzzerInjectionPoint(36);
[-3.514511838138425e+307,-1.7976931348623157e+308,-1.4515033196894892e+308];
FuzzerInjectionPoint(37);
function f55(a56, a57, a58) {
FuzzerInjectionPoint(38);
    a58 && a58;
FuzzerInjectionPoint(39);
    const v60 = a58++;
FuzzerInjectionPoint(40);
    v60 >>> v60;
FuzzerInjectionPoint(41);
    const v62 = {

        h: v53,

        ...v51,

        [2]: 268435456,

        c: a58,

        2: a58,

        e: -4,

    };
FuzzerInjectionPoint(49);
    v62[1];
FuzzerInjectionPoint(50);
    return -4;
FuzzerInjectionPoint(51);
}
FuzzerInjectionPoint(52);
f55(f55(), f55, 268435456);
FuzzerInjectionPoint(53);
%OptimizeMaglevOnNextCall(f55);
FuzzerInjectionPoint(54);
f55();