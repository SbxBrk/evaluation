
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Date();
FuzzerInjectionPoint(2);
const v2 = [v1,Date,v1,Date];
FuzzerInjectionPoint(3);
const v3 = [v1,v2,v2,v1];
FuzzerInjectionPoint(4);
try { v3.flat(); } catch (e) {}
FuzzerInjectionPoint(5);
const v5 = v3?.reduceRight;
FuzzerInjectionPoint(6);
v5.g = v5;
FuzzerInjectionPoint(7);
let v6;
FuzzerInjectionPoint(8);
try { v6 = new v5(v3); } catch (e) {}
FuzzerInjectionPoint(9);
v6 ?? v6;
FuzzerInjectionPoint(10);
const v8 = [v3,v3,v3,Date,v2];
FuzzerInjectionPoint(11);
const v10 = 207 | 207;
FuzzerInjectionPoint(12);
v10 ^ v10;
FuzzerInjectionPoint(13);
const v12 = { maxByteLength: 207 };
FuzzerInjectionPoint(14);
const v13 = v12?.__lookupGetter__;
FuzzerInjectionPoint(15);
v13.length = v13;
FuzzerInjectionPoint(16);
try { new v13(v12); } catch (e) {}
FuzzerInjectionPoint(17);
12 & 12;
FuzzerInjectionPoint(18);
const v18 = new Uint16Array(12);
FuzzerInjectionPoint(19);
v18[1];
FuzzerInjectionPoint(20);
const v21 = -8 <= -8;
FuzzerInjectionPoint(21);
const v23 = 9223372036854775807 * 9223372036854775807;
FuzzerInjectionPoint(22);
v23 > v23;
FuzzerInjectionPoint(23);
-v23;
FuzzerInjectionPoint(24);
const v27 = 764 >>> 764;
FuzzerInjectionPoint(25);
v27 >>> v27;
FuzzerInjectionPoint(26);
v27 << v27;
FuzzerInjectionPoint(27);
256 | 256;
FuzzerInjectionPoint(28);
-9007199254740990 - -9007199254740990;
FuzzerInjectionPoint(29);
-9007199254740990 !== -9007199254740990;
FuzzerInjectionPoint(30);
const v36 = -9007199254740990 <= -9007199254740990;
FuzzerInjectionPoint(31);
const v38 = WeakMap?.constructor;
FuzzerInjectionPoint(32);
let v39;
FuzzerInjectionPoint(33);
try { v39 = new v38(Uint16Array); } catch (e) {}
FuzzerInjectionPoint(34);
const v40 = v39 ?? v39;
FuzzerInjectionPoint(35);
v40 ?? v40;
FuzzerInjectionPoint(36);
let v42;
FuzzerInjectionPoint(37);
try { v42 = new WeakMap(); } catch (e) {}
FuzzerInjectionPoint(38);
try { v42.delete(40323); } catch (e) {}
FuzzerInjectionPoint(39);
let v44;
FuzzerInjectionPoint(40);
try { v44 = v42.set(v5, v21); } catch (e) {}
FuzzerInjectionPoint(41);
try { v44.delete(v38); } catch (e) {}
FuzzerInjectionPoint(42);
let v46;
FuzzerInjectionPoint(43);
try { v46 = v42.delete(v42); } catch (e) {}
FuzzerInjectionPoint(44);
v46 || v46;
FuzzerInjectionPoint(45);
!v46;
FuzzerInjectionPoint(46);
const v49 = new WeakMap();
FuzzerInjectionPoint(47);
const v50 = v49?.constructor;
FuzzerInjectionPoint(48);
let v51;
FuzzerInjectionPoint(49);
try { v51 = new v50(); } catch (e) {}
FuzzerInjectionPoint(50);
try { v51.delete(v3); } catch (e) {}
FuzzerInjectionPoint(51);
try { v49.delete(WeakMap); } catch (e) {}
FuzzerInjectionPoint(52);
function f54(a55) {
FuzzerInjectionPoint(53);
    const v56 = a55 ?? a55;
FuzzerInjectionPoint(54);
    v56 ?? v56;
FuzzerInjectionPoint(55);
    const v58 = a55?.constructor;
FuzzerInjectionPoint(56);
    v58 ?? v58;
FuzzerInjectionPoint(57);
    const v60 = v58 ?? v58;
FuzzerInjectionPoint(58);
    v60 ?? v60;
FuzzerInjectionPoint(59);
    const v62 = v58 ?? v58;
FuzzerInjectionPoint(60);
    v62 ?? v62;
FuzzerInjectionPoint(61);
    const v64 = v62 ?? v62;
FuzzerInjectionPoint(62);
    v64 ?? v64;
FuzzerInjectionPoint(63);
    v64 ?? v64;
FuzzerInjectionPoint(64);
    const v73 = {

        p(a68) {
FuzzerInjectionPoint(66);
            const t0 = {};
FuzzerInjectionPoint(67);
            t0.b = WeakMap;
FuzzerInjectionPoint(68);
            const v70 = {};
FuzzerInjectionPoint(69);
            v70.b = WeakMap;
FuzzerInjectionPoint(70);
            v70.g = WeakMap;
FuzzerInjectionPoint(71);
            const v71 = {};
FuzzerInjectionPoint(72);
            v71.b = WeakMap;
FuzzerInjectionPoint(73);
            v71.g = WeakMap;
FuzzerInjectionPoint(74);
            v71.f = this;
FuzzerInjectionPoint(75);
            const v72 = {};
FuzzerInjectionPoint(76);
            v72.b = WeakMap;
FuzzerInjectionPoint(77);
            v72.g = WeakMap;
FuzzerInjectionPoint(78);
            v72.c = a68;
FuzzerInjectionPoint(79);
            return v49;
FuzzerInjectionPoint(80);
        },

    };
FuzzerInjectionPoint(82);
    try { v73.p(12); } catch (e) {}
FuzzerInjectionPoint(83);
    v73[71] = v73;
FuzzerInjectionPoint(84);
    return v73;
FuzzerInjectionPoint(85);
}
FuzzerInjectionPoint(86);
try { f54.bind(f54); } catch (e) {}
FuzzerInjectionPoint(87);
f54.caller;
FuzzerInjectionPoint(88);
const v77 = f54();
FuzzerInjectionPoint(89);
v77[71] = v77;
FuzzerInjectionPoint(90);
f54()[71];
FuzzerInjectionPoint(91);
const v80 = [-Infinity,-1000000000.0];
FuzzerInjectionPoint(92);
try { v80.values(); } catch (e) {}
FuzzerInjectionPoint(93);
try { v80.push(207); } catch (e) {}
FuzzerInjectionPoint(94);
const v84 = { e: -2.220446049250313e-16 };
FuzzerInjectionPoint(95);
let v85;
FuzzerInjectionPoint(96);
try { v85 = v84.propertyIsEnumerable(v2); } catch (e) {}
FuzzerInjectionPoint(97);
v85 || v85;
FuzzerInjectionPoint(98);
!(v85 || v85);
FuzzerInjectionPoint(99);
v84.e = v84;
FuzzerInjectionPoint(100);
const v89 = {};
FuzzerInjectionPoint(101);
v89.e = v89;
FuzzerInjectionPoint(102);
const v90 = v89.constructor;
FuzzerInjectionPoint(103);
try { v90.freeze(v77); } catch (e) {}
FuzzerInjectionPoint(104);
let v92;
FuzzerInjectionPoint(105);
try { v92 = v90.entries(-2.220446049250313e-16); } catch (e) {}
FuzzerInjectionPoint(106);
try { v92.toLocaleString(); } catch (e) {}
FuzzerInjectionPoint(107);
let v94;
FuzzerInjectionPoint(108);
try { v94 = v90.create(764, 764); } catch (e) {}
FuzzerInjectionPoint(109);
v94 ?? v94;
FuzzerInjectionPoint(110);
const v96 = v94 ?? v94;
FuzzerInjectionPoint(111);
v96 ?? v96;
FuzzerInjectionPoint(112);
try { v90.create(v90, v8); } catch (e) {}
FuzzerInjectionPoint(113);
const v99 = v90.seal(v80);
FuzzerInjectionPoint(114);
const v100 = v99?.reduceRight;
FuzzerInjectionPoint(115);
let v101;
FuzzerInjectionPoint(116);
try { v101 = new v100(v84); } catch (e) {}
FuzzerInjectionPoint(117);
v101 ?? v101;
FuzzerInjectionPoint(118);
v101 ?? v101;
FuzzerInjectionPoint(119);
const v105 = this?.TypeError;
FuzzerInjectionPoint(120);
try { new v105(v36); } catch (e) {}
FuzzerInjectionPoint(121);
let v107;
FuzzerInjectionPoint(122);
try { v107 = v105.captureStackTrace(v77, Uint16Array); } catch (e) {}
FuzzerInjectionPoint(123);
v107 ?? v107;
FuzzerInjectionPoint(124);
let v109;
FuzzerInjectionPoint(125);
try { v109 = new v105(256); } catch (e) {}
FuzzerInjectionPoint(126);
v109.message;
FuzzerInjectionPoint(127);
const v111 = v109?.__defineGetter__;
FuzzerInjectionPoint(128);
try { new v111(v51, v51); } catch (e) {}
FuzzerInjectionPoint(129);
try { new v111(v85, v39); } catch (e) {}
FuzzerInjectionPoint(130);
let v114;
FuzzerInjectionPoint(131);
try { v114 = new v111(v49, v99); } catch (e) {}
FuzzerInjectionPoint(132);
const v115 = v114 ?? v114;
FuzzerInjectionPoint(133);
v115 ?? v115;
FuzzerInjectionPoint(134);
const v117 = this.console;
FuzzerInjectionPoint(135);
try { v117.timeLog(); } catch (e) {}
FuzzerInjectionPoint(136);
function f119() {
FuzzerInjectionPoint(137);
}