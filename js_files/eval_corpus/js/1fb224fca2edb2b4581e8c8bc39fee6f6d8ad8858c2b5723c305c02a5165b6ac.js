
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    class C2 {

    }
FuzzerInjectionPoint(5);
    const v3 = {};
FuzzerInjectionPoint(6);
    function f4(a5, a6) {
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    v3.get = f4;
FuzzerInjectionPoint(9);
    const v8 = new Proxy(C2, v3);
FuzzerInjectionPoint(10);
    v8.length;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
new F0();
FuzzerInjectionPoint(13);
const v14 = new Uint32Array(3127);
FuzzerInjectionPoint(14);
function f16() {
FuzzerInjectionPoint(15);
    return v14;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
let v17 = undefined;
FuzzerInjectionPoint(18);
const v18 = f16();
FuzzerInjectionPoint(19);
function F19() {
FuzzerInjectionPoint(20);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
let v22 = 0;
FuzzerInjectionPoint(23);
try {
FuzzerInjectionPoint(24);
const t0 = -0.0;
FuzzerInjectionPoint(25);
t0(F19, F19);
FuzzerInjectionPoint(26);
} catch (e) {}
FuzzerInjectionPoint(27);
const v24 = v22++;
FuzzerInjectionPoint(28);
v24 - v24;
FuzzerInjectionPoint(29);
[v17,f16,...BigInt64Array] = v18;
FuzzerInjectionPoint(30);
class C26 extends F0 {

    static get c() {
FuzzerInjectionPoint(32);
    }

    static [BigInt64Array] = v18;

    static [256];

    [BigInt64Array] = BigInt64Array;

    static [f16];

}
FuzzerInjectionPoint(38);
new C26();