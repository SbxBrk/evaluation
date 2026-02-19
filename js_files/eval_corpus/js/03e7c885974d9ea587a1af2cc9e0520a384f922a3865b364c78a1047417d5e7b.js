
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v8 = {

        ..."now",

        [-1](a5) {
FuzzerInjectionPoint(5);
            this[4] = -1;
FuzzerInjectionPoint(6);
            this[Symbol];
FuzzerInjectionPoint(7);
            return a5;
FuzzerInjectionPoint(8);
        },

        [-1]: 1.4080652492466896,

        58: -1,

    };
FuzzerInjectionPoint(12);
    return v8;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
f0[1];
FuzzerInjectionPoint(17);
1010900895n | 1010900895n;
FuzzerInjectionPoint(18);
-733644668 >> -733644668;
FuzzerInjectionPoint(19);
try { ("object").normalize(); } catch (e) {}
FuzzerInjectionPoint(20);
"b" || 0.39390109426413844;
FuzzerInjectionPoint(21);
for (let v27 = 0; v27 < 5; v27++) {
FuzzerInjectionPoint(22);
    const t21 = "b";
FuzzerInjectionPoint(23);
    t21[v27] = v27;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
2.2250738585072014e-308 * 2.2250738585072014e-308;
FuzzerInjectionPoint(26);
try { Int32Array.from("b"); } catch (e) {}
FuzzerInjectionPoint(27);
const v34 = new Int32Array(268435456);
FuzzerInjectionPoint(28);
2 % 2;
FuzzerInjectionPoint(29);
BigInt64Array.length;
FuzzerInjectionPoint(30);
new BigInt64Array(90);
FuzzerInjectionPoint(31);
class C42 {

}
FuzzerInjectionPoint(33);
C42.length;
FuzzerInjectionPoint(34);
function f44(a45) {
FuzzerInjectionPoint(35);
    a45 ?? a45;
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
Float32Array.BYTES_PER_ELEMENT = Float32Array;
FuzzerInjectionPoint(38);
const v48 = [-21603.41681207728,0.0,1.0,-4.0,-3.1704553645229616,-2.220446049250313e-16,8.539133097682312e+307,-460.6081428209417];
FuzzerInjectionPoint(39);
function f49(a50, a51) {
FuzzerInjectionPoint(40);
    a50.d = a50;
FuzzerInjectionPoint(41);
    const v52 = { [v48]: a51 };
FuzzerInjectionPoint(42);
    v52.c = v52;
FuzzerInjectionPoint(43);
    class C53 {

    }
FuzzerInjectionPoint(45);
    const v54 = new C53();
FuzzerInjectionPoint(46);
    const v55 = v54?.constructor;
FuzzerInjectionPoint(47);
    try { new v55(); } catch (e) {}
FuzzerInjectionPoint(48);
    return f49;
FuzzerInjectionPoint(49);
}
FuzzerInjectionPoint(50);
f49(f49, v48);
FuzzerInjectionPoint(51);
Float32Array.toString = f44;
FuzzerInjectionPoint(52);
function f58() {
FuzzerInjectionPoint(53);
    let v59;
FuzzerInjectionPoint(54);
    try { v59 = ("object").substring(268435456, 268435456); } catch (e) {}
FuzzerInjectionPoint(55);
    const v60 = v34[v59];
FuzzerInjectionPoint(56);
    try {
FuzzerInjectionPoint(57);
        C42.getOwnPropertyDescriptors(v59, v59, 268435456, v60);
FuzzerInjectionPoint(58);
    } catch(e62) {
FuzzerInjectionPoint(59);
    }
FuzzerInjectionPoint(60);
    function f63(a64, a65, a66) {
FuzzerInjectionPoint(61);
    }
FuzzerInjectionPoint(62);
    f63.c = f63;
FuzzerInjectionPoint(63);
    class C67 {

        [C42] = f63;

        static [Float32Array] = f58;

    }
FuzzerInjectionPoint(67);
    new C67();
FuzzerInjectionPoint(68);
}
FuzzerInjectionPoint(69);
f58();
FuzzerInjectionPoint(70);
f58();
FuzzerInjectionPoint(71);
%OptimizeMaglevOnNextCall(f58);
FuzzerInjectionPoint(72);
f58(2, "b", 268435456);