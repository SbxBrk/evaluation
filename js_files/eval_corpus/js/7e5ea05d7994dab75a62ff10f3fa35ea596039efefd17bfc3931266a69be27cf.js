
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[-2.4911982085102764,1e-15,1000000000000.0,87.06238472968266];
FuzzerInjectionPoint(2);
const v1 = [0.905594750938157,-3.0,-1.7976931348623157e+308,700924.6132136555,1.0];
FuzzerInjectionPoint(3);
[1000.0];
FuzzerInjectionPoint(4);
[-1e-15,0.2836889603559801];
FuzzerInjectionPoint(5);
const v4 = [-1000000.0,0.014234501761067442,111.85240990318448,NaN,1000.0,0.8015664788631287,3.0,1.0,-3.8206199326475705];
FuzzerInjectionPoint(6);
class C7 {

    get c() {
FuzzerInjectionPoint(8);
        try {
FuzzerInjectionPoint(9);
        } catch(e9) {
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
    }

    [-1n];

}
FuzzerInjectionPoint(14);
let v10;
FuzzerInjectionPoint(15);
try { v10 = new C7(); } catch (e) {}
FuzzerInjectionPoint(16);
const v11 = v10?.__defineSetter__;
FuzzerInjectionPoint(17);
try { new v11(); } catch (e) {}
FuzzerInjectionPoint(18);
new C7();
FuzzerInjectionPoint(19);
new C7();
FuzzerInjectionPoint(20);
new C7();
FuzzerInjectionPoint(21);
function f16() {
FuzzerInjectionPoint(22);
    function f17(a18) {
FuzzerInjectionPoint(23);
        a18.arguments;
FuzzerInjectionPoint(24);
        return f17;
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
    f17.prototype = f17;
FuzzerInjectionPoint(27);
    function f20(a21) {
FuzzerInjectionPoint(28);
        const v22 = f17 != v4;
FuzzerInjectionPoint(29);
        !v22;
FuzzerInjectionPoint(30);
        const v24 = v22 ? f17 : v4;
FuzzerInjectionPoint(31);
        v24.d = v24;
FuzzerInjectionPoint(32);
        return v24;
FuzzerInjectionPoint(33);
    }
FuzzerInjectionPoint(34);
    try { f20(v1); } catch (e) {}
FuzzerInjectionPoint(35);
    try { f20(); } catch (e) {}
FuzzerInjectionPoint(36);
    f17.toString = f20;
FuzzerInjectionPoint(37);
    const v27 = new f17(f16);
FuzzerInjectionPoint(38);
    try { v27(v27); } catch (e) {}
FuzzerInjectionPoint(39);
    const v29 = v27.toLocaleString(v27, v27);
FuzzerInjectionPoint(40);
    try { v29.apply(v29, v29); } catch (e) {}
FuzzerInjectionPoint(41);
    const v31 = v29.split;
FuzzerInjectionPoint(42);
    v31 ?? v31;
FuzzerInjectionPoint(43);
    v31 ?? v31;
FuzzerInjectionPoint(44);
    let v34;
FuzzerInjectionPoint(45);
    try { v34 = v31(); } catch (e) {}
FuzzerInjectionPoint(46);
    v34 ?? v34;
FuzzerInjectionPoint(47);
    const v36 = v34 ?? v34;
FuzzerInjectionPoint(48);
    v36 ?? v36;
FuzzerInjectionPoint(49);
    try { ("1073741823").link("1073741823"); } catch (e) {}
FuzzerInjectionPoint(50);
    const v40 = ("1073741823")[2];
FuzzerInjectionPoint(51);
    try { v40.isWellFormed(); } catch (e) {}
FuzzerInjectionPoint(52);
    let v42;
FuzzerInjectionPoint(53);
    try { v42 = v40.trim(); } catch (e) {}
FuzzerInjectionPoint(54);
    try { v42.split(v42, v31); } catch (e) {}
FuzzerInjectionPoint(55);
    v40.valueOf(v31, f16, v34)[0];
FuzzerInjectionPoint(56);
}
FuzzerInjectionPoint(57);
const v46 = f16();
FuzzerInjectionPoint(58);
v46 ?? v46;
FuzzerInjectionPoint(59);
v46 ?? v46;
FuzzerInjectionPoint(60);
f16();
FuzzerInjectionPoint(61);
%OptimizeMaglevOnNextCall(f16);
FuzzerInjectionPoint(62);
f16();