
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int32Array(4);
FuzzerInjectionPoint(2);
const v5 = new Int8Array(16);
FuzzerInjectionPoint(3);
v5[1] = v5;
FuzzerInjectionPoint(4);
const v8 = new BigInt64Array(117);
FuzzerInjectionPoint(5);
v8[32];
FuzzerInjectionPoint(6);
class C10 {

}
FuzzerInjectionPoint(8);
function f11() {
FuzzerInjectionPoint(9);
    for (let v12 = 0; v12 < 5; v12++) {
FuzzerInjectionPoint(10);
        const v13 = v12 | v12;
FuzzerInjectionPoint(11);
        const v14 = %WasmArray();
FuzzerInjectionPoint(12);
        v13 + v13;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return f11;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v16 = [1073741823,16,-65535];
FuzzerInjectionPoint(17);
const v17 = [255,-9007199254740991,64,10];
FuzzerInjectionPoint(18);
const v18 = [15546,-28870,255,-9223372036854775808,-256,1073741824,-9007199254740990,-59384,-699848762];
FuzzerInjectionPoint(19);
class C19 {

    static n(a21) {
FuzzerInjectionPoint(21);
        super[v17];
FuzzerInjectionPoint(22);
        Math.round(a21);
FuzzerInjectionPoint(23);
        61747 / a21;
FuzzerInjectionPoint(24);
        const v27 = 61747 * 61747;
FuzzerInjectionPoint(25);
        +61747;
FuzzerInjectionPoint(26);
        -a21 & 61747;
FuzzerInjectionPoint(27);
        Math.random();
FuzzerInjectionPoint(28);
        return v27;
FuzzerInjectionPoint(29);
    }

    [v18] = v18;

    static #h = v18;

}
FuzzerInjectionPoint(33);
const v32 = new C19();
FuzzerInjectionPoint(34);
let v35 = new Uint32Array(255);
FuzzerInjectionPoint(35);
v35 = v32;
FuzzerInjectionPoint(36);
const v36 = [1000,9,1,-9223372036854775808,-9223372036854775807,414819097,-877];
FuzzerInjectionPoint(37);
try { v36.filter(v36); } catch (e) {}
FuzzerInjectionPoint(38);
const v40 = new Uint8ClampedArray(3272, 3272);
FuzzerInjectionPoint(39);
v40.byteOffset |= 3272;
FuzzerInjectionPoint(40);
const v41 = [2093289100,127,1034543053,256,1572481309,129,435449558,1197506727,292118752,-4294967296];
FuzzerInjectionPoint(41);
for (let v42 = 0; v42 < 32; v42++) {
FuzzerInjectionPoint(42);
    v41["p" + v42] = v42;
FuzzerInjectionPoint(43);
}
FuzzerInjectionPoint(44);
const v45 = [268435441,9007199254740991,129,1175733830,-1199341638,127];
FuzzerInjectionPoint(45);
const v46 = [-4294967295,65537,-4294967295,-128,-38639,-9223372036854775808,-363568432];
FuzzerInjectionPoint(46);
v46[1] = v46;
FuzzerInjectionPoint(47);
[-12576];
FuzzerInjectionPoint(48);
function f48(a49, a50) {
FuzzerInjectionPoint(49);
    const v52 = ({})[105];
FuzzerInjectionPoint(50);
    const v54 = Math.expm1();
FuzzerInjectionPoint(51);
    const v55 = !v52;
FuzzerInjectionPoint(52);
    v55 && v55;
FuzzerInjectionPoint(53);
    return v54;
FuzzerInjectionPoint(54);
}
FuzzerInjectionPoint(55);
!(v45 in v16);
FuzzerInjectionPoint(56);
v5 === v36;
FuzzerInjectionPoint(57);
let v61 = 784.9345105359632;
FuzzerInjectionPoint(58);
function f62() {
FuzzerInjectionPoint(59);
    function f63() {
FuzzerInjectionPoint(60);
        let v64 = [-4.574839920719732e+307,-684897.3660371981,-5.33633729498926e+307,-63.566365315322855,-216.36563280501946,898.0003322701318,-1.0612406499078815e+308,0.8647534076377874,3.0];
FuzzerInjectionPoint(61);
        const v65 = [0.8637210239793355];
FuzzerInjectionPoint(62);
        try { v65.flat(); } catch (e) {}
FuzzerInjectionPoint(63);
        const v67 = [-8.009403368853425,NaN,-5.811355869728678];
FuzzerInjectionPoint(64);
        v67[2147483648] = v64;
FuzzerInjectionPoint(65);
        const v69 = this?.SyntaxError;
FuzzerInjectionPoint(66);
        try { new v69(117); } catch (e) {}
FuzzerInjectionPoint(67);
        const v71 = [];
FuzzerInjectionPoint(68);
        const v72 = /(x)(x)(x)\1*/msgi;
FuzzerInjectionPoint(69);
        function f74(a75, a76, a77) {
FuzzerInjectionPoint(70);
            const t69 = a75.constructor;
FuzzerInjectionPoint(71);
            t69(v72);
FuzzerInjectionPoint(72);
        }
FuzzerInjectionPoint(73);
        try { f74(1073741823n); } catch (e) {}
FuzzerInjectionPoint(74);
        const v81 = { arguments: v71 };
FuzzerInjectionPoint(75);
        let v82;
FuzzerInjectionPoint(76);
        try { v82 = v81.valueOf(); } catch (e) {}
FuzzerInjectionPoint(77);
        ({"d":v82,"length":v64,...v61} = v64);
FuzzerInjectionPoint(78);
        function f83() {
FuzzerInjectionPoint(79);
            return f83;
FuzzerInjectionPoint(80);
        }
FuzzerInjectionPoint(81);
        const v84 = /W/dsgi;
FuzzerInjectionPoint(82);
        const v85 = { __proto__: v84 };
FuzzerInjectionPoint(83);
        try { ("execution").fontsize(v85); } catch (e) {}
FuzzerInjectionPoint(84);
        delete v81[f63];
FuzzerInjectionPoint(85);
        v2[1073741823] = v61;
FuzzerInjectionPoint(86);
        v67 === v36;
FuzzerInjectionPoint(87);
        return v81;
FuzzerInjectionPoint(88);
    }
FuzzerInjectionPoint(89);
    %OptimizeMaglevOnNextCall(f63);
FuzzerInjectionPoint(90);
    f63();
FuzzerInjectionPoint(91);
    return f63;
FuzzerInjectionPoint(92);
}
FuzzerInjectionPoint(93);
f62.length = f62;
FuzzerInjectionPoint(94);
f62();
FuzzerInjectionPoint(95);
const v92 = f62();
FuzzerInjectionPoint(96);
v92.name = v92;