
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v11 = {

        m(a5, a6) {
FuzzerInjectionPoint(4);
            let v9 = -1242605751;
FuzzerInjectionPoint(5);
            v9++;
FuzzerInjectionPoint(6);
            return v9;
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    v11.e = v11;
FuzzerInjectionPoint(10);
    return v11;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
function f13() {
FuzzerInjectionPoint(14);
    function F14(a16, a17, a18) {
FuzzerInjectionPoint(15);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f0[Symbol] = f13;
FuzzerInjectionPoint(19);
("undefined").fontcolor();
FuzzerInjectionPoint(20);
const v24 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(21);
const v26 = [-1000000.0];
FuzzerInjectionPoint(22);
[-3.514511838138425e+307,-1.7976931348623157e+308,-1.4515033196894892e+308];
FuzzerInjectionPoint(23);
function f28(a29, a30, a31) {
FuzzerInjectionPoint(24);
    a31 >> a31;
FuzzerInjectionPoint(25);
    const v33 = a31++;
FuzzerInjectionPoint(26);
    v33 >>> v33;
FuzzerInjectionPoint(27);
    const v35 = {

        h: v26,

        ...v24,

        [2]: 268435456,

        c: a31,

        2: a31,

        e: -4,

    };
FuzzerInjectionPoint(35);
    v35[1];
FuzzerInjectionPoint(36);
    return -4;
FuzzerInjectionPoint(37);
}
FuzzerInjectionPoint(38);
f28(f28(), f28, 268435456);
FuzzerInjectionPoint(39);
%OptimizeMaglevOnNextCall(f28);
FuzzerInjectionPoint(40);
f28();