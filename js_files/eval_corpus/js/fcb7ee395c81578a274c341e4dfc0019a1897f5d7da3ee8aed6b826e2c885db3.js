
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new WeakMap();
FuzzerInjectionPoint(2);
function F2(a4) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    const v5 = this?.constructor;
FuzzerInjectionPoint(5);
    try { new v5(a4); } catch (e) {}
FuzzerInjectionPoint(6);
    this.d = v1;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v7 = new F2(v1);
FuzzerInjectionPoint(9);
const v8 = v7?.__defineGetter__;
FuzzerInjectionPoint(10);
let v9;
FuzzerInjectionPoint(11);
try { v9 = v8.toString(); } catch (e) {}
FuzzerInjectionPoint(12);
let v10;
FuzzerInjectionPoint(13);
try { v10 = new v8(F2, WeakMap); } catch (e) {}
FuzzerInjectionPoint(14);
try {
FuzzerInjectionPoint(15);
    v10 > v9;
FuzzerInjectionPoint(16);
} catch(e12) {
FuzzerInjectionPoint(17);
    e12.length = 6;
FuzzerInjectionPoint(18);
} finally {
FuzzerInjectionPoint(19);
    v9.b ^= v10;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
const v14 = new F2(v1);
FuzzerInjectionPoint(22);
let v15;
FuzzerInjectionPoint(23);
try { v15 = v14.hasOwnProperty(WeakMap); } catch (e) {}
FuzzerInjectionPoint(24);
v15 && v15;
FuzzerInjectionPoint(25);
const v17 = new F2(v14);
FuzzerInjectionPoint(26);
const v20 = [v14,[v17,[v17],v17,WeakMap],v17,WeakMap];
FuzzerInjectionPoint(27);
try { v20.every(v14); } catch (e) {}
FuzzerInjectionPoint(28);
[0.28537944630524725,-4.0];
FuzzerInjectionPoint(29);
([1e-15,0.5839356106376836,1000.0,-1000000.0,-677.5938715219312,1000.0,-3.0,549.9364052550452,-0.0,0.7308273087220766])[7];
FuzzerInjectionPoint(30);
[6.150450281844293,1000.0,533.468217999372,3.444585013153013];
FuzzerInjectionPoint(31);
function f31(a32, a33) {
FuzzerInjectionPoint(32);
    a32 ?? a32;
FuzzerInjectionPoint(33);
    const v35 = a32 ?? a32;
FuzzerInjectionPoint(34);
    v35 ?? v35;
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
let v37;
FuzzerInjectionPoint(37);
try { v37 = f31(v17, v20); } catch (e) {}
FuzzerInjectionPoint(38);
const v38 = f31();
FuzzerInjectionPoint(39);
function f39() {
FuzzerInjectionPoint(40);
    return 5.810937265033386;
FuzzerInjectionPoint(41);
}
FuzzerInjectionPoint(42);
function f40() {
FuzzerInjectionPoint(43);
    const v41 = {};
FuzzerInjectionPoint(44);
    v41.h = v41;
FuzzerInjectionPoint(45);
    v41.c = v41;
FuzzerInjectionPoint(46);
    return v41;
FuzzerInjectionPoint(47);
}
FuzzerInjectionPoint(48);
try { f40(); } catch (e) {}
FuzzerInjectionPoint(49);
let v43;
FuzzerInjectionPoint(50);
try { v43 = f40(); } catch (e) {}
FuzzerInjectionPoint(51);
v43.h;
FuzzerInjectionPoint(52);
let v45 = f40();
FuzzerInjectionPoint(53);
v45.h = v45;
FuzzerInjectionPoint(54);
v45.c = v45;
FuzzerInjectionPoint(55);
const v46 = [-865879.4747004735];
FuzzerInjectionPoint(56);
let v47;
FuzzerInjectionPoint(57);
try { v47 = v46.keys(); } catch (e) {}
FuzzerInjectionPoint(58);
try { v47.reduce(v38); } catch (e) {}
FuzzerInjectionPoint(59);
function f49() {
FuzzerInjectionPoint(60);
    let v50 = -163530867;
FuzzerInjectionPoint(61);
    const v51 = v50--;
FuzzerInjectionPoint(62);
    const v52 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(63);
    const v53 = v52.at();
FuzzerInjectionPoint(64);
    for (let v54 = 0; v54 < 5; v54++) {
FuzzerInjectionPoint(65);
        const v55 = v52[v54];
FuzzerInjectionPoint(66);
        v55 >>> v55;
FuzzerInjectionPoint(67);
        v45--;
FuzzerInjectionPoint(68);
        const v58 = [v55];
FuzzerInjectionPoint(69);
        v58[0];
FuzzerInjectionPoint(70);
        v52[v37] = v9;
FuzzerInjectionPoint(71);
        v14.d = v52;
FuzzerInjectionPoint(72);
        --v10;
FuzzerInjectionPoint(73);
        v51 ** v53;
FuzzerInjectionPoint(74);
        gc({ execution: "async", type: "minor" });
FuzzerInjectionPoint(75);
        v58[0] = v58;
FuzzerInjectionPoint(76);
    }
FuzzerInjectionPoint(77);
    function f68(a69) {
FuzzerInjectionPoint(78);
        a69 ?? a69;
FuzzerInjectionPoint(79);
        const v74 = {

            a: -128,

            a: v50,

            ...v46,

            get f() {

            },

            set a(a73) {
FuzzerInjectionPoint(86);
                super[a73] = this;
FuzzerInjectionPoint(87);
            },

        };
FuzzerInjectionPoint(89);
        v74[0] = v74;
FuzzerInjectionPoint(90);
    }
FuzzerInjectionPoint(91);
    const v75 = f68();
FuzzerInjectionPoint(92);
    try { Symbol.keyFor(v45); } catch (e) {}
FuzzerInjectionPoint(93);
    let v78;
FuzzerInjectionPoint(94);
    try { v78 = new Symbol(v75, f49, v53); } catch (e) {}
FuzzerInjectionPoint(95);
    v78 ?? v78;
FuzzerInjectionPoint(96);
    try { Uint8ClampedArray.from("function"); } catch (e) {}
FuzzerInjectionPoint(97);
    Uint8ClampedArray.e = Uint8ClampedArray;
FuzzerInjectionPoint(98);
    const v83 = new Uint8ClampedArray(1);
FuzzerInjectionPoint(99);
    v83[0] = v83;
FuzzerInjectionPoint(100);
    v83[0] = v83;
FuzzerInjectionPoint(101);
    v83[0] = v83;
FuzzerInjectionPoint(102);
}
FuzzerInjectionPoint(103);
f49.arguments;
FuzzerInjectionPoint(104);
f49.arguments = f49;
FuzzerInjectionPoint(105);
const v85 = f49(2.0, f39, f39);
FuzzerInjectionPoint(106);
const v86 = v85 ?? v85;
FuzzerInjectionPoint(107);
v86 ?? v86;
FuzzerInjectionPoint(108);
f49();
FuzzerInjectionPoint(109);
%OptimizeMaglevOnNextCall(f49);
FuzzerInjectionPoint(110);
f49();