
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = /foo(?<=bar)baz/giy;
FuzzerInjectionPoint(2);
const v4 = /Xa\Bb/mudgi;
FuzzerInjectionPoint(3);
!true;
FuzzerInjectionPoint(4);
function f7() {
FuzzerInjectionPoint(5);
    return v3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
class C8 {

    o(a10, a11, a12) {
FuzzerInjectionPoint(9);
        %VerifyType(this);
FuzzerInjectionPoint(10);
        f7--;
FuzzerInjectionPoint(11);
        const v17 = -1491160638 || -4096;
FuzzerInjectionPoint(12);
        Math.floor(-1491160638);
FuzzerInjectionPoint(13);
        f7 & f7;
FuzzerInjectionPoint(14);
        return v17;
FuzzerInjectionPoint(15);
    }

}
FuzzerInjectionPoint(17);
new C8();
FuzzerInjectionPoint(18);
new C8();
FuzzerInjectionPoint(19);
new C8();
FuzzerInjectionPoint(20);
let v25 = 122;
FuzzerInjectionPoint(21);
v25--;
FuzzerInjectionPoint(22);
const v27 = Array(v25);
FuzzerInjectionPoint(23);
try { v27.push(); } catch (e) {}
FuzzerInjectionPoint(24);
const v29 = [-1000000000000.0,2.0,-1e-15,-5.0050640670918645];
FuzzerInjectionPoint(25);
const v30 = [3.0,-4.0,1.7976931348623157e+308,-1.0,-7.081833756406592];
FuzzerInjectionPoint(26);
try { v30.toSorted(v25); } catch (e) {}
FuzzerInjectionPoint(27);
const v32 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(28);
let v33 = 247;
FuzzerInjectionPoint(29);
v33++;
FuzzerInjectionPoint(30);
const v35 = v33 - v33;
FuzzerInjectionPoint(31);
v35 - v35;
FuzzerInjectionPoint(32);
function f37(a38, a39) {
FuzzerInjectionPoint(33);
    try { a38.keys(); } catch (e) {}
FuzzerInjectionPoint(34);
    a39 ?? a39;
FuzzerInjectionPoint(35);
    const v42 = a39 ?? a39;
FuzzerInjectionPoint(36);
    v42 ?? v42;
FuzzerInjectionPoint(37);
    Object.defineProperty(a38, 82, { writable: true, enumerable: true, value: v33 });
FuzzerInjectionPoint(38);
    const v44 = { 3: v30, [v27]: v29, __proto__: v27, ...v27 };
FuzzerInjectionPoint(39);
    return a39;
FuzzerInjectionPoint(40);
}
FuzzerInjectionPoint(41);
f37.arguments;
FuzzerInjectionPoint(42);
let v46 = f37.length;
FuzzerInjectionPoint(43);
v46++;
FuzzerInjectionPoint(44);
const v48 = f37(v32);
FuzzerInjectionPoint(45);
v48 ?? v48;
FuzzerInjectionPoint(46);
const v50 = v30.constructor;
FuzzerInjectionPoint(47);
try { v50.fromAsync(f37); } catch (e) {}
FuzzerInjectionPoint(48);
class C52 extends v50 {

}
FuzzerInjectionPoint(50);
C52.length = C52;
FuzzerInjectionPoint(51);
const v53 = new C52();
FuzzerInjectionPoint(52);
v53.e = v53;
FuzzerInjectionPoint(53);
const v54 = f37(v27);
FuzzerInjectionPoint(54);
v54 ?? v54;
FuzzerInjectionPoint(55);
const v59 = new Int8Array(12);
FuzzerInjectionPoint(56);
v59[5] = v59;
FuzzerInjectionPoint(57);
v50[v29] = v25;
FuzzerInjectionPoint(58);
const v60 = %WasmArray();
FuzzerInjectionPoint(59);
const v65 = -9854 >> -9854;
FuzzerInjectionPoint(60);
v65 / v65;
FuzzerInjectionPoint(61);
const v67 = v65 >>> -9854;
FuzzerInjectionPoint(62);
const v69 = Math.pow(v65, v65 ?? -429685.864568576);
FuzzerInjectionPoint(63);
v69 >>> v69;
FuzzerInjectionPoint(64);
const v71 = v67 - v65;
FuzzerInjectionPoint(65);
v71 ^ v71;
FuzzerInjectionPoint(66);
const v73 = !v71;
FuzzerInjectionPoint(67);
v73 && v73;
FuzzerInjectionPoint(68);
4096 - 4096;
FuzzerInjectionPoint(69);
const v78 = new Float64Array(4096);
FuzzerInjectionPoint(70);
try { v78.join(v4); } catch (e) {}
FuzzerInjectionPoint(71);
[-3.0,1.0,-199.14121431626938];
FuzzerInjectionPoint(72);
[1.0,-1.3283687121713204e+308,1.6959275858780654,7.437581034289117,-2.2250738585072014e-308,1000000000.0,887.2301339828341,32.316434537852956];
FuzzerInjectionPoint(73);
[5.0,-1.3665175526696902e+307];
FuzzerInjectionPoint(74);
new Int8Array([-47675,-64045,1376283592,4,2147483649,-65537,512,-16873,268435440,-2]);
FuzzerInjectionPoint(75);
let v89 = [Infinity,-6.625385000296753e+307,0.9821188464770548,5.34759434743547e+306,1.0,-2.2250738585072014e-308];
FuzzerInjectionPoint(76);
const v90 = [0.030136847760869667,1000000000000.0,-680.3290261761779];
FuzzerInjectionPoint(77);
v90[1];
FuzzerInjectionPoint(78);
v89 ^= v90;
FuzzerInjectionPoint(79);
try { ("byteLength").toString(); } catch (e) {}
FuzzerInjectionPoint(80);
function f96() {
FuzzerInjectionPoint(81);
    return "FlQ3y";
FuzzerInjectionPoint(82);
}
FuzzerInjectionPoint(83);
0 - 0;
FuzzerInjectionPoint(84);
0 >> 0;
FuzzerInjectionPoint(85);
do {
FuzzerInjectionPoint(86);
    const v100 = v89++;
FuzzerInjectionPoint(87);
    v100 - v100;
FuzzerInjectionPoint(88);
} while ((() => {
FuzzerInjectionPoint(89);
        const v103 = 5 < 5;
FuzzerInjectionPoint(90);
        !v103;
FuzzerInjectionPoint(91);
        return v103;
FuzzerInjectionPoint(92);
    })())
FuzzerInjectionPoint(93);
try { ("h").lastIndexOf(12); } catch (e) {}
FuzzerInjectionPoint(94);
try {
FuzzerInjectionPoint(95);
    new v48("512", 4096);
FuzzerInjectionPoint(96);
} catch(e109) {
FuzzerInjectionPoint(97);
    e109.name = e109;
FuzzerInjectionPoint(98);
}
FuzzerInjectionPoint(99);
const v111 = [1664];
FuzzerInjectionPoint(100);
try { v111.some(v67); } catch (e) {}
FuzzerInjectionPoint(101);
[536870888,-27222,64,268435456,57005,-3,-2147483647,-4294967297,10];
FuzzerInjectionPoint(102);
[26919,0];
FuzzerInjectionPoint(103);
let v116;
FuzzerInjectionPoint(104);
try { v116 = gc(); } catch (e) {}
FuzzerInjectionPoint(105);
v116 ?? v116;
FuzzerInjectionPoint(106);
gc();