
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.d = 1095832803;
FuzzerInjectionPoint(4);
    this.a = 1095832803;
FuzzerInjectionPoint(5);
    this.h = 1095832803;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F0();
FuzzerInjectionPoint(8);
new F0();
FuzzerInjectionPoint(9);
const v5 = new F0();
FuzzerInjectionPoint(10);
const v6 = v5?.constructor;
FuzzerInjectionPoint(11);
try { new v6(); } catch (e) {}
FuzzerInjectionPoint(12);
1.7976931348623157e+308 >>> 1.7976931348623157e+308;
FuzzerInjectionPoint(13);
3 >> 3;
FuzzerInjectionPoint(14);
new Uint32Array(3);
FuzzerInjectionPoint(15);
const v18 = new Int32Array(4096);
FuzzerInjectionPoint(16);
v18[2399] = v18;
FuzzerInjectionPoint(17);
3021 + 3021;
FuzzerInjectionPoint(18);
new Float64Array(3021);
FuzzerInjectionPoint(19);
[-1.0,-5.091800220035418,0.0];
FuzzerInjectionPoint(20);
const v24 = [-1000.0,353265.3371806496,1e-15,0.0,-1000000.0,5.017958548513064,0.13430543145018214,-732.3123772720621];
FuzzerInjectionPoint(21);
const v25 = [-3.0,-1000000000.0,5.0,1.7976931348623157e+308,-7.916897590046151e+307,239279.01639301027];
FuzzerInjectionPoint(22);
try { v25.fill(3); } catch (e) {}
FuzzerInjectionPoint(23);
-2147483649n & -2147483649n;
FuzzerInjectionPoint(24);
const t22 = "TG";
FuzzerInjectionPoint(25);
t22[1] = "TG";
FuzzerInjectionPoint(26);
let v33;
FuzzerInjectionPoint(27);
try { v33 = ("toStringTag").small(); } catch (e) {}
FuzzerInjectionPoint(28);
[3.0,-9.885480886233417,0.032370798067606454,5.0,-2.0559612159090346,-1000000.0,-714963.6024210395,-1000000.0,0.0012920867275058034,1.7976931348623157e+308];
FuzzerInjectionPoint(29);
[-2.220446049250313e-16];
FuzzerInjectionPoint(30);
const v37 = [1000.0,6.904044292664086,3.2064654093603773e+307,7.4517753866308];
FuzzerInjectionPoint(31);
try { v37.includes(-2147483649n); } catch (e) {}
FuzzerInjectionPoint(32);
function f39(a40) {
FuzzerInjectionPoint(33);
    function f41(a42) {
FuzzerInjectionPoint(34);
        return f41;
FuzzerInjectionPoint(35);
    }
FuzzerInjectionPoint(36);
    try { f41(v24); } catch (e) {}
FuzzerInjectionPoint(37);
    return v33;
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
const v45 = Symbol.toPrimitive;
FuzzerInjectionPoint(40);
Symbol.for(v45.description);
FuzzerInjectionPoint(41);
v37[v45] = f39;
FuzzerInjectionPoint(42);
const t41 = "seal";
FuzzerInjectionPoint(43);
t41[1] = "seal";
FuzzerInjectionPoint(44);
const v50 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(45);
const v51 = [-3.514511838138425e+307,-1.7976931348623157e+308,-1.4515033196894892e+308];
FuzzerInjectionPoint(46);
try { v51.find(v50); } catch (e) {}
FuzzerInjectionPoint(47);
const v55 = this?.SuppressedError;
FuzzerInjectionPoint(48);
try { new v55("toStringTag", 3021, 9223372036854775807n); } catch (e) {}
FuzzerInjectionPoint(49);
const v57 = this?.SyntaxError;
FuzzerInjectionPoint(50);
let v58;
FuzzerInjectionPoint(51);
try { v58 = new v57(v37); } catch (e) {}
FuzzerInjectionPoint(52);
v58.name;
FuzzerInjectionPoint(53);
let v60;
FuzzerInjectionPoint(54);
try {
FuzzerInjectionPoint(55);
const t0 = "seal";
FuzzerInjectionPoint(56);
v60 = t0(1024, "seal", this, "seal");
FuzzerInjectionPoint(57);
} catch (e) {}
FuzzerInjectionPoint(58);
v60 ?? v60;
FuzzerInjectionPoint(59);
const v62 = [4,129,4294967295,127,536870888,65537,-34973,-2147483648,-58606,-2147483647];
FuzzerInjectionPoint(60);
let v63;
FuzzerInjectionPoint(61);
try { v63 = v62.reverse(); } catch (e) {}
FuzzerInjectionPoint(62);
try { v63.slice("TG", v57); } catch (e) {}
FuzzerInjectionPoint(63);
v62[9] = v62;
FuzzerInjectionPoint(64);
gc();
FuzzerInjectionPoint(65);