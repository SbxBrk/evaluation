
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
f0[Symbol.toPrimitive] = f0;
FuzzerInjectionPoint(4);
let v5 = -2.220446049250313e-16;
FuzzerInjectionPoint(5);
v5--;
FuzzerInjectionPoint(6);
class C7 {

    static [f0];

    #m(a9) {
FuzzerInjectionPoint(9);
        super.b >>= -569.1815295465454;
FuzzerInjectionPoint(10);
        try {
FuzzerInjectionPoint(11);
            f0();
FuzzerInjectionPoint(12);
        } catch(e11) {
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        return v5;
FuzzerInjectionPoint(15);
    }

    [f0] = v5;

}
FuzzerInjectionPoint(18);
new C7();
FuzzerInjectionPoint(19);
new C7();
FuzzerInjectionPoint(20);
new C7();
FuzzerInjectionPoint(21);
new Int16Array();
FuzzerInjectionPoint(22);
try { Float32Array.bind(Symbol); } catch (e) {}
FuzzerInjectionPoint(23);
new Float32Array();
FuzzerInjectionPoint(24);
const v24 = new BigInt64Array();
FuzzerInjectionPoint(25);
try { v24.reverse(); } catch (e) {}
FuzzerInjectionPoint(26);
[];
FuzzerInjectionPoint(27);
[-149037183];
FuzzerInjectionPoint(28);
const v28 = [2050773698,-4294967296,6,3,-716370108,-9007199254740992];
FuzzerInjectionPoint(29);
function f30(a31, a32, a33) {
FuzzerInjectionPoint(30);
    a32 ^ a32;
FuzzerInjectionPoint(31);
    try { a33.toString(); } catch (e) {}
FuzzerInjectionPoint(32);
    return { __proto__: v28, ...10 };
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
function f38() {
FuzzerInjectionPoint(35);
    const v39 = {

        apply: f30,

        call: f38,

        construct: f30,

        deleteProperty: f38,

        get: f38,

        isExtensible: f30,

    };
FuzzerInjectionPoint(43);
    try { v39.isExtensible(v39, v39, v24); } catch (e) {}
FuzzerInjectionPoint(44);
    const v41 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(45);
    try { v41.concat(v41); } catch (e) {}
FuzzerInjectionPoint(46);
    for (let v43 = 0; v43 < 5; v43++) {
FuzzerInjectionPoint(47);
        const v44 = v43 >> v43;
FuzzerInjectionPoint(48);
        const v45 = f30(v43, v44, v28);
FuzzerInjectionPoint(49);
        try { v45.pop(); } catch (e) {}
FuzzerInjectionPoint(50);
        const v48 = f30(v43, v44, v28)?.__defineSetter__;
FuzzerInjectionPoint(51);
        try { new v48(10, v43); } catch (e) {}
FuzzerInjectionPoint(52);
        f30(v43, v44, v28)[3];
FuzzerInjectionPoint(53);
        %OptimizeMaglevOnNextCall(f30);
FuzzerInjectionPoint(54);
        f30(v43, v44, v28)[2];
FuzzerInjectionPoint(55);
        const v54 = v44 << v44;
FuzzerInjectionPoint(56);
        v54 === v54;
FuzzerInjectionPoint(57);
        class C56 extends Uint8ClampedArray {

            static h;

        }
FuzzerInjectionPoint(60);
    }
FuzzerInjectionPoint(61);
}
FuzzerInjectionPoint(62);
f38();
FuzzerInjectionPoint(63);
f38();
FuzzerInjectionPoint(64);
%OptimizeMaglevOnNextCall(f38);
FuzzerInjectionPoint(65);
f38();