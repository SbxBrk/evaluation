
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint8Array(1059);
FuzzerInjectionPoint(2);
new BigUint64Array(136);
FuzzerInjectionPoint(3);
new BigUint64Array(4);
FuzzerInjectionPoint(4);
new WeakMap();
FuzzerInjectionPoint(5);
Array(203);
FuzzerInjectionPoint(6);
const v16 = new Int8Array(8);
FuzzerInjectionPoint(7);
const v19 = new Int16Array(11);
FuzzerInjectionPoint(8);
const v22 = new Int32Array(1024);
FuzzerInjectionPoint(9);
const v23 = [11,v22];
FuzzerInjectionPoint(10);
let v24 = [v23];
FuzzerInjectionPoint(11);
class C25 {

    static set g(a27) {
FuzzerInjectionPoint(13);
    }

    static c;

    b;

    #b = v16;

    static d;

    [65536n];

    #d = 8;

    a;

    [v22];

}
FuzzerInjectionPoint(23);
const v28 = new C25();
FuzzerInjectionPoint(24);
new C25();
FuzzerInjectionPoint(25);
new C25();
FuzzerInjectionPoint(26);
[8,v16,v23,v19,1024];
FuzzerInjectionPoint(27);
function F32() {
FuzzerInjectionPoint(28);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(29);
    --v24;
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
const v35 = new F32();
FuzzerInjectionPoint(32);
new F32();
FuzzerInjectionPoint(33);
const v37 = new F32();
FuzzerInjectionPoint(34);
const v38 = /Z[\011]h?/mdsgi;
FuzzerInjectionPoint(35);
v38.dotAll = v38;
FuzzerInjectionPoint(36);
/(?<a>.)\k<a>/vsiy;
FuzzerInjectionPoint(37);
try { v37.m(); } catch (e) {}
FuzzerInjectionPoint(38);
for (let v41 = 0; v41 < 5; v41++) {
FuzzerInjectionPoint(39);
    v28["p"] = v41;
FuzzerInjectionPoint(40);
}
FuzzerInjectionPoint(41);
new Uint32Array(3127, v35);