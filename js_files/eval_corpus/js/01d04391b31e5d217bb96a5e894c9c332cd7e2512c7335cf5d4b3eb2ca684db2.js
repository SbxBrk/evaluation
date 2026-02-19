
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new WeakMap();
FuzzerInjectionPoint(2);
const v5 = [v4,v4];
FuzzerInjectionPoint(3);
["-12",v5,v5,WeakMap,v5,v4,v5];
FuzzerInjectionPoint(4);
["776498074",v4];
FuzzerInjectionPoint(5);
class C11 {

    byteOffset;

    valueOf(a13, a14, a15, a16) {
FuzzerInjectionPoint(8);
        for (let v17 = 0; v17 < 32; v17++) {
FuzzerInjectionPoint(9);
            a13["p" + v17] = v17;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        return a16;
FuzzerInjectionPoint(12);
    }

    static p(a21, a22, a23) {
FuzzerInjectionPoint(14);
        const v24 = ("-12")[this];
FuzzerInjectionPoint(15);
        Math.tan(v24);
FuzzerInjectionPoint(16);
        -706744865 >> a21;
FuzzerInjectionPoint(17);
        new Int8Array(64);
FuzzerInjectionPoint(18);
        new Float32Array(6);
FuzzerInjectionPoint(19);
        new BigUint64Array(3073);
FuzzerInjectionPoint(20);
        -706744865 - v24;
FuzzerInjectionPoint(21);
        !v24;
FuzzerInjectionPoint(22);
        return v24;
FuzzerInjectionPoint(23);
    }

}
FuzzerInjectionPoint(25);
new C11();
FuzzerInjectionPoint(26);
new C11();
FuzzerInjectionPoint(27);
new C11();
FuzzerInjectionPoint(28);
function f47() {
FuzzerInjectionPoint(29);
    class C49 {

    }
FuzzerInjectionPoint(31);
    function f50(a51, a52, a53) {
FuzzerInjectionPoint(32);
        const v54 = /abc?/musg;
FuzzerInjectionPoint(33);
        const v55 = /W/mdi;
FuzzerInjectionPoint(34);
        function f56(a57, a58) {
FuzzerInjectionPoint(35);
            eval(a57.e);
FuzzerInjectionPoint(36);
            return f50;
FuzzerInjectionPoint(37);
        }
FuzzerInjectionPoint(38);
        f56(v55);
FuzzerInjectionPoint(39);
        f56(v54.__proto__);
FuzzerInjectionPoint(40);
        return f56;
FuzzerInjectionPoint(41);
    }
FuzzerInjectionPoint(42);
    const v65 = f50();
FuzzerInjectionPoint(43);
    f50(v65, f50, v65, "pBoLL", v65, C49);
FuzzerInjectionPoint(44);
    %OptimizeFunctionOnNextCall(f50);
FuzzerInjectionPoint(45);
    f50();
FuzzerInjectionPoint(46);
    C49.bind();
FuzzerInjectionPoint(47);
    C49.constructor;
FuzzerInjectionPoint(48);
    new C49();
FuzzerInjectionPoint(49);
    const v71 = new C49();
FuzzerInjectionPoint(50);
    const v72 = v71.__lookupGetter__;
FuzzerInjectionPoint(51);
    try { v72(); } catch (e) {}
FuzzerInjectionPoint(52);
    function f74() {
FuzzerInjectionPoint(53);
        return f74;
FuzzerInjectionPoint(54);
    }
FuzzerInjectionPoint(55);
    f74();
FuzzerInjectionPoint(56);
    %OptimizeMaglevOnNextCall(f74);
FuzzerInjectionPoint(57);
    [34169,-49119,64139,2147483649,-1657008867,13,1073741823,784891619];
FuzzerInjectionPoint(58);
    [2,-976684843,268435439,-563098532];
FuzzerInjectionPoint(59);
    const v78 = [1,257,-4294967295];
FuzzerInjectionPoint(60);
    for (let v79 = 0; v79 < 32; v79++) {
FuzzerInjectionPoint(61);
        v78["p" + v79] = v79;
FuzzerInjectionPoint(62);
    }
FuzzerInjectionPoint(63);
    [2147483649,-209080503,127,-8,268435439,9007199254740991,-2005872875,1798928296,16];
FuzzerInjectionPoint(64);
    ([64,536870887,129,-25338,2,11]).flat();
FuzzerInjectionPoint(65);
    [26182,-9223372036854775807,13,-1,10,-1647,9,302352815,1];
FuzzerInjectionPoint(66);
    function f86(a87, a88, a89) {
FuzzerInjectionPoint(67);
        a89 & a89;
FuzzerInjectionPoint(68);
        const v94 = {

            [a87](a92, a93) {
FuzzerInjectionPoint(70);
            },

        };
FuzzerInjectionPoint(72);
        v94?.flags;
FuzzerInjectionPoint(73);
        v94.undefined();
FuzzerInjectionPoint(74);
        return a87;
FuzzerInjectionPoint(75);
    }
FuzzerInjectionPoint(76);
    let v97;
FuzzerInjectionPoint(77);
    try { v97 = f86(f86, 43323, 43323); } catch (e) {}
FuzzerInjectionPoint(78);
    v97 ?? v97;
FuzzerInjectionPoint(79);
    const v99 = f86();
FuzzerInjectionPoint(80);
    v99 ?? v99;
FuzzerInjectionPoint(81);
    const v101 = f86();
FuzzerInjectionPoint(82);
    v101 ?? v101;
FuzzerInjectionPoint(83);
    %OptimizeFunctionOnNextCall(f86);
FuzzerInjectionPoint(84);
    const v103 = f86();
FuzzerInjectionPoint(85);
    v103 ?? v103;
FuzzerInjectionPoint(86);
    constructor();
FuzzerInjectionPoint(87);
}
FuzzerInjectionPoint(88);
f47();
FuzzerInjectionPoint(89);
f47("pBoLL", 55346n);
FuzzerInjectionPoint(90);
%OptimizeMaglevOnNextCall(f47);
FuzzerInjectionPoint(91);
f47();