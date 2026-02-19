
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [2795,352952681,2795];
FuzzerInjectionPoint(2);
const v4 = [v3,1073741824,2795];
FuzzerInjectionPoint(3);
v4.fill(v3);
FuzzerInjectionPoint(4);
const v6 = [2795,v4,v4,352952681,v4];
FuzzerInjectionPoint(5);
function f7(a8, a9) {
FuzzerInjectionPoint(6);
    a8 * a8;
FuzzerInjectionPoint(7);
    const v11 = a9 - a9;
FuzzerInjectionPoint(8);
    const v14 = {

        ...v4,

        set d(a13) {
FuzzerInjectionPoint(11);
        },

        [v11]: 352952681,

        65536: v6,

        b: a8,

        d: 1073741824,

        e: v4,

    };
FuzzerInjectionPoint(18);
    return v14;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f7.e = f7;
FuzzerInjectionPoint(21);
f7(1073741824, 352952681);
FuzzerInjectionPoint(22);
const v20 = new Uint8Array(9, f7(1073741824, 352952681), f7(2795, 1073741824));
FuzzerInjectionPoint(23);
new Uint8Array(9);
FuzzerInjectionPoint(24);
new Float32Array(7);
FuzzerInjectionPoint(25);
new Int32Array(7);
FuzzerInjectionPoint(26);
function f30() {
FuzzerInjectionPoint(27);
    const v31 = [536870912,4];
FuzzerInjectionPoint(28);
    const v33 = Math.log2(v31);
FuzzerInjectionPoint(29);
    let v34 = ~v33;
FuzzerInjectionPoint(30);
    const v35 = Math >= v31;
FuzzerInjectionPoint(31);
    const v37 = v33 == v35 ? v33 : v35;
FuzzerInjectionPoint(32);
    try {
FuzzerInjectionPoint(33);
        new Uint8Array(127, 2795, 352952681, v20);
FuzzerInjectionPoint(34);
    } catch(e39) {
FuzzerInjectionPoint(35);
    }
FuzzerInjectionPoint(36);
    v34 === v34;
FuzzerInjectionPoint(37);
    Math.abs(7);
FuzzerInjectionPoint(38);
    Math.sign(v37);
FuzzerInjectionPoint(39);
    Math.trunc(989893.6557179857);
FuzzerInjectionPoint(40);
    989893.6557179857 ?? 989893.6557179857;
FuzzerInjectionPoint(41);
    let v48 = 0;
FuzzerInjectionPoint(42);
    v48 >> v48;
FuzzerInjectionPoint(43);
    do {
FuzzerInjectionPoint(44);
        const t43 = 6.809690776979981;
FuzzerInjectionPoint(45);
        t43[2] = 6.809690776979981;
FuzzerInjectionPoint(46);
        v34 += 127;
FuzzerInjectionPoint(47);
        Math.f = v48;
FuzzerInjectionPoint(48);
        v48++;
FuzzerInjectionPoint(49);
    } while (v48 < 1)
FuzzerInjectionPoint(50);
    return 6.809690776979981;
FuzzerInjectionPoint(51);
}
FuzzerInjectionPoint(52);
let v53 = f30();
FuzzerInjectionPoint(53);
v53--;
FuzzerInjectionPoint(54);
f30();
FuzzerInjectionPoint(55);
%OptimizeMaglevOnNextCall(f30);
FuzzerInjectionPoint(56);
f30();