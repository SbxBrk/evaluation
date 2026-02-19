
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int32Array(0);
FuzzerInjectionPoint(2);
function F4() {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    const v7 = [];
FuzzerInjectionPoint(5);
    const v8 = [-3.0,-6.218482968113619,0.938887202212197,-2.220446049250313e-16,1e-15,-1000000.0,-8.35733901240246,2.2250738585072014e-308,-3.0];
FuzzerInjectionPoint(6);
    const v9 = [-Infinity,532.9570037247408,39.40085944333305,1e-15,-0.0,-1000.0,1e-15,-2.2250738585072014e-308,-459063.8853420996,3.0];
FuzzerInjectionPoint(7);
    [-1000.0,-7.048116617507024e+306,-7.3001687924732845,0.9314247967618631,-1.59719906547014e+308,-2.220446049250313e-16,-3.0,-4.808213834350143];
FuzzerInjectionPoint(8);
    class C11 {

        [v8] = v9;

    }
FuzzerInjectionPoint(11);
    const v12 = new C11();
FuzzerInjectionPoint(12);
    const t11 = v12.constructor;
FuzzerInjectionPoint(13);
    new t11();
FuzzerInjectionPoint(14);
    const v15 = new C11();
FuzzerInjectionPoint(15);
    const v16 = v15?.propertyIsEnumerable;
FuzzerInjectionPoint(16);
    let v17;
FuzzerInjectionPoint(17);
    try { v17 = v16(v15); } catch (e) {}
FuzzerInjectionPoint(18);
    v17 ?? v17;
FuzzerInjectionPoint(19);
    const v19 = new C11();
FuzzerInjectionPoint(20);
    const t19 = v19.constructor;
FuzzerInjectionPoint(21);
    new t19();
FuzzerInjectionPoint(22);
    const t21 = v19?.constructor;
FuzzerInjectionPoint(23);
    const v23 = new t21();
FuzzerInjectionPoint(24);
    const t23 = v23.constructor;
FuzzerInjectionPoint(25);
    new t23();
FuzzerInjectionPoint(26);
    let v27 = 4096;
FuzzerInjectionPoint(27);
    v27++;
FuzzerInjectionPoint(28);
    const t26 = 2;
FuzzerInjectionPoint(29);
    t26[1] = 2;
FuzzerInjectionPoint(30);
    const v36 = 6 - 6;
FuzzerInjectionPoint(31);
    v36 >> v36;
FuzzerInjectionPoint(32);
    65535 ^ 65535;
FuzzerInjectionPoint(33);
    function f40() {
FuzzerInjectionPoint(34);
        const t33 = "n";
FuzzerInjectionPoint(35);
        t33[0] = "n";
FuzzerInjectionPoint(36);
    }
FuzzerInjectionPoint(37);
    const v43 = f40();
FuzzerInjectionPoint(38);
    f40.d = f40;
FuzzerInjectionPoint(39);
    const v44 = [f40,f40,f40,v43];
FuzzerInjectionPoint(40);
    [v44,v43,f40];
FuzzerInjectionPoint(41);
    const v48 = 0.6999560135022361 >> 0.6999560135022361;
FuzzerInjectionPoint(42);
    let v49 = v48 / v48;
FuzzerInjectionPoint(43);
    v49--;
FuzzerInjectionPoint(44);
    function f51() {
FuzzerInjectionPoint(45);
    }
FuzzerInjectionPoint(46);
    function f52() {
FuzzerInjectionPoint(47);
    }
FuzzerInjectionPoint(48);
    f52.arguments = f52;
FuzzerInjectionPoint(49);
    const v53 = [f51];
FuzzerInjectionPoint(50);
    class C54 extends f52 {

    }
FuzzerInjectionPoint(52);
    const v55 = new C54();
FuzzerInjectionPoint(53);
    v55.caller;
FuzzerInjectionPoint(54);
    let v57 = 256;
FuzzerInjectionPoint(55);
    const v58 = v57--;
FuzzerInjectionPoint(56);
    v58 === v58;
FuzzerInjectionPoint(57);
    const v61 = Int8Array.name;
FuzzerInjectionPoint(58);
    try { v61.blink(); } catch (e) {}
FuzzerInjectionPoint(59);
    const v65 = new Uint32Array(3127);
FuzzerInjectionPoint(60);
    let v66 = 2455;
FuzzerInjectionPoint(61);
    v66--;
FuzzerInjectionPoint(62);
    let v69 = new BigInt64Array();
FuzzerInjectionPoint(63);
    function f70() {
FuzzerInjectionPoint(64);
        return v65;
FuzzerInjectionPoint(65);
    }
FuzzerInjectionPoint(66);
    function f71(a72, a73, a74, a75) {
FuzzerInjectionPoint(67);
    }
FuzzerInjectionPoint(68);
    const v76 = f71(v66, 3127, BigInt64Array, v69);
FuzzerInjectionPoint(69);
    try { v76.reduce(v7); } catch (e) {}
FuzzerInjectionPoint(70);
    const v78 = v76?.entries;
FuzzerInjectionPoint(71);
    let v79;
FuzzerInjectionPoint(72);
    try { v79 = v78(); } catch (e) {}
FuzzerInjectionPoint(73);
    v79 ?? v79;
FuzzerInjectionPoint(74);
    const v81 = f70();
FuzzerInjectionPoint(75);
    const v82 = f70();
FuzzerInjectionPoint(76);
    const t75 = v82?.constructor;
FuzzerInjectionPoint(77);
    new t75(v15, v82, v15);
FuzzerInjectionPoint(78);
    let v85;
FuzzerInjectionPoint(79);
    try { v85 = v82.subarray(-5.771959226483423, -5.771959226483423); } catch (e) {}
FuzzerInjectionPoint(80);
    let v86 = f70();
FuzzerInjectionPoint(81);
    [v69,v86,...BigInt64Array] = v81;
FuzzerInjectionPoint(82);
    const v88 = Date(v44);
FuzzerInjectionPoint(83);
    try { v88.setFullYear(Map, -6n, v69); } catch (e) {}
FuzzerInjectionPoint(84);
    const v91 = 1073741823 != 1073741823;
FuzzerInjectionPoint(85);
    v91 || v91;
FuzzerInjectionPoint(86);
    const v93 = !v91;
FuzzerInjectionPoint(87);
    v93 && v93;
FuzzerInjectionPoint(88);
    new BigUint64Array(1e-15, BigUint64Array);
FuzzerInjectionPoint(89);
    Symbol.species;
FuzzerInjectionPoint(90);
    const v102 = [];
FuzzerInjectionPoint(91);
    let v103;
FuzzerInjectionPoint(92);
    try { v103 = v102.forEach(v53); } catch (e) {}
FuzzerInjectionPoint(93);
    v103 ?? v103;
FuzzerInjectionPoint(94);
    v102.copyWithin();
FuzzerInjectionPoint(95);
    const v106 = [];
FuzzerInjectionPoint(96);
    try { v106.toReversed(); } catch (e) {}
FuzzerInjectionPoint(97);
    const v108 = [];
FuzzerInjectionPoint(98);
    try { v108.reduceRight(v85); } catch (e) {}
FuzzerInjectionPoint(99);
    const v110 = v108.concat(BigUint64Array);
FuzzerInjectionPoint(100);
    const v111 = [185,v108];
FuzzerInjectionPoint(101);
    try { v111.sort(v110); } catch (e) {}
FuzzerInjectionPoint(102);
    function f113() {
FuzzerInjectionPoint(103);
        const v114 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(104);
        for (let v115 = 0; v115 < 32; v115++) {
FuzzerInjectionPoint(105);
            v115 + v115;
FuzzerInjectionPoint(106);
        }
FuzzerInjectionPoint(107);
        for (let v117 = 0; v117 < 5; v117++) {
FuzzerInjectionPoint(108);
            const v118 = v114[v117];
FuzzerInjectionPoint(109);
            v118 > v118;
FuzzerInjectionPoint(110);
        }
FuzzerInjectionPoint(111);
        return f113;
FuzzerInjectionPoint(112);
    }
FuzzerInjectionPoint(113);
    function f121() {
FuzzerInjectionPoint(114);
    }
FuzzerInjectionPoint(115);
    f121.caller = f121;
FuzzerInjectionPoint(116);
    let v122;
FuzzerInjectionPoint(117);
    try { v122 = f113(); } catch (e) {}
FuzzerInjectionPoint(118);
    const t117 = v122();
FuzzerInjectionPoint(119);
    const v124 = new t117();
FuzzerInjectionPoint(120);
    try { v124(); } catch (e) {}
FuzzerInjectionPoint(121);
}
FuzzerInjectionPoint(122);
new F4();
FuzzerInjectionPoint(123);
function f127() {
FuzzerInjectionPoint(124);
}