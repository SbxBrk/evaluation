
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array();
FuzzerInjectionPoint(2);
v2.valueOf = 3830;
FuzzerInjectionPoint(3);
const v6 = { maxByteLength: 65537 };
FuzzerInjectionPoint(4);
new ArrayBuffer(9, v6);
FuzzerInjectionPoint(5);
new Float64Array();
FuzzerInjectionPoint(6);
const v12 = new Int8Array();
FuzzerInjectionPoint(7);
3 !== 3;
FuzzerInjectionPoint(8);
const v16 = Int16Array.length;
FuzzerInjectionPoint(9);
const v17 = Uint16Array + Int16Array;
FuzzerInjectionPoint(10);
const v18 = delete v6[v17];
FuzzerInjectionPoint(11);
try { v16(); } catch (e) {}
FuzzerInjectionPoint(12);
let [v20,v21,v22,v23] = v12;
FuzzerInjectionPoint(13);
try { v20.setUTCMilliseconds(); } catch (e) {}
FuzzerInjectionPoint(14);
new Int16Array(3);
FuzzerInjectionPoint(15);
new Int32Array(223);
FuzzerInjectionPoint(16);
new BigUint64Array(214);
FuzzerInjectionPoint(17);
const v37 = [-128,1,-4294967296];
FuzzerInjectionPoint(18);
function f42() {
FuzzerInjectionPoint(19);
    const v44 = new Int16Array(7);
FuzzerInjectionPoint(20);
    let v45 = v44[6];
FuzzerInjectionPoint(21);
    v45--;
FuzzerInjectionPoint(22);
    let v47 = 151;
FuzzerInjectionPoint(23);
    v47++;
FuzzerInjectionPoint(24);
    const v49 = new Uint32Array(0, 0, 0);
FuzzerInjectionPoint(25);
    v49.values();
FuzzerInjectionPoint(26);
    const v52 = new BigUint64Array(0, 0, 0);
FuzzerInjectionPoint(27);
    const v53 = v52.entries();
FuzzerInjectionPoint(28);
    const v54 = v37?.every;
FuzzerInjectionPoint(29);
    try { v54(v53); } catch (e) {}
FuzzerInjectionPoint(30);
    let v56;
FuzzerInjectionPoint(31);
    try { v56 = v52.copyWithin(0, Int16Array); } catch (e) {}
FuzzerInjectionPoint(32);
    try { v56.findIndex(); } catch (e) {}
FuzzerInjectionPoint(33);
    function f59(a60) {
FuzzerInjectionPoint(34);
        const v61 = a60 % a60;
FuzzerInjectionPoint(35);
        v61 - v61;
FuzzerInjectionPoint(36);
        const v63 = {};
FuzzerInjectionPoint(37);
    }
FuzzerInjectionPoint(38);
    try { f59(); } catch (e) {}
FuzzerInjectionPoint(39);
    const v65 = -(-4294967295);
FuzzerInjectionPoint(40);
    v65 + v65;
FuzzerInjectionPoint(41);
    const v67 = [3.0,9.365569336886505,-647.9933748150243,-1.597803968919998e+308,-1000000000000.0,0.9537029266120515,-437269.33180082566,1000000000.0,1.7543032826849344e+308];
FuzzerInjectionPoint(42);
    class C68 {

    }
FuzzerInjectionPoint(44);
    const v69 = new C68();
FuzzerInjectionPoint(45);
    const v70 = new C68();
FuzzerInjectionPoint(46);
    const v71 = new C68();
FuzzerInjectionPoint(47);
    function f72(a73, a74) {
FuzzerInjectionPoint(48);
        a74 ?? a74;
FuzzerInjectionPoint(49);
        a73[16] = a73;
FuzzerInjectionPoint(50);
        const v78 = {

            f: a73,

            set e(a77) {
FuzzerInjectionPoint(53);
            },

            [a73]: v70,

        };
FuzzerInjectionPoint(56);
    }
FuzzerInjectionPoint(57);
    f72(v69);
FuzzerInjectionPoint(58);
    class C80 {

        constructor(a82, a83) {
FuzzerInjectionPoint(60);
            this.e(v67);
FuzzerInjectionPoint(61);
            %OptimizeFunctionOnNextCall(f72);
FuzzerInjectionPoint(62);
            f72(this);
FuzzerInjectionPoint(63);
        }

        e = f72;

    }
FuzzerInjectionPoint(66);
    new C80(v71);
FuzzerInjectionPoint(67);
    new C80();
FuzzerInjectionPoint(68);
}
FuzzerInjectionPoint(69);
f42();
FuzzerInjectionPoint(70);
%PrepareFunctionForOptimization(f42);
FuzzerInjectionPoint(71);
function f90() {
FuzzerInjectionPoint(72);
    new Uint32Array(104, 104, 104);
FuzzerInjectionPoint(73);
    [-4096,4294967296];
FuzzerInjectionPoint(74);
    new Uint16Array();
FuzzerInjectionPoint(75);
    Float64Array & 104;
FuzzerInjectionPoint(76);
    for (let v98 = 0; v98 < 5; v98++) {
FuzzerInjectionPoint(77);
        [-3.0,-Infinity,0.18799975444074957,-1.0,1.5380932269082126e+308,3.0,0.7391707212245339];
FuzzerInjectionPoint(78);
    }
FuzzerInjectionPoint(79);
}
FuzzerInjectionPoint(80);
f90();
FuzzerInjectionPoint(81);
f90();
FuzzerInjectionPoint(82);
%OptimizeMaglevOnNextCall(f90);
FuzzerInjectionPoint(83);
f90();
FuzzerInjectionPoint(84);
-0.3394744863085828;
FuzzerInjectionPoint(85);
function f105(a106, a107, a108) {
FuzzerInjectionPoint(86);
    a106 ?? a106;
FuzzerInjectionPoint(87);
    a107 ?? a107;
FuzzerInjectionPoint(88);
    const v112 = ({}).constructor;
FuzzerInjectionPoint(89);
    try { new v112(); } catch (e) {}
FuzzerInjectionPoint(90);
    v112.freeze();
FuzzerInjectionPoint(91);
    return v112;
FuzzerInjectionPoint(92);
}
FuzzerInjectionPoint(93);
const v115 = f105();
FuzzerInjectionPoint(94);
f105();
FuzzerInjectionPoint(95);
const v117 = Int8Array % v17;
FuzzerInjectionPoint(96);
try { v115.valueOf(v18, v117, 2.2250738585072014e-308, Int8Array); } catch (e) {}
FuzzerInjectionPoint(97);
new Uint16Array(3888);
FuzzerInjectionPoint(98);
new Float64Array(284);