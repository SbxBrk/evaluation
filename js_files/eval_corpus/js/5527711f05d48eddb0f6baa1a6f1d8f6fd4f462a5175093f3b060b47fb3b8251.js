
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
function F1() {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    this.d = v0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v3 = new F1(F1, F1);
FuzzerInjectionPoint(7);
const v4 = new F1(v3, v3);
FuzzerInjectionPoint(8);
const v5 = v4?.toLocaleString;
FuzzerInjectionPoint(9);
try { v5.toString(); } catch (e) {}
FuzzerInjectionPoint(10);
let v7;
FuzzerInjectionPoint(11);
try { v7 = new v5(); } catch (e) {}
FuzzerInjectionPoint(12);
v7 ?? v7;
FuzzerInjectionPoint(13);
const v9 = new F1();
FuzzerInjectionPoint(14);
v9.d;
FuzzerInjectionPoint(15);
function f11() {
FuzzerInjectionPoint(16);
    return F1;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
const v12 = [3];
FuzzerInjectionPoint(19);
v12[0];
FuzzerInjectionPoint(20);
try { v12.reduceRight(v7, v5); } catch (e) {}
FuzzerInjectionPoint(21);
let v15;
FuzzerInjectionPoint(22);
try { v15 = v12.reduceRight(v9); } catch (e) {}
FuzzerInjectionPoint(23);
v15 ?? v15;
FuzzerInjectionPoint(24);
v15 ?? v15;
FuzzerInjectionPoint(25);
[65535,2,-247401635,21039,-3,2147483647,-5,-518422029,9];
FuzzerInjectionPoint(26);
[-907320703,33293,10,7,-268435456,1737890354,-65535,9007199254740990];
FuzzerInjectionPoint(27);
const v21 = new WeakSet();
FuzzerInjectionPoint(28);
try { v21.has(v5); } catch (e) {}
FuzzerInjectionPoint(29);
-4.0 >>> -4.0;
FuzzerInjectionPoint(30);
function f25() {
FuzzerInjectionPoint(31);
    const v28 = Array();
FuzzerInjectionPoint(32);
    const v29 = v28?.findLast;
FuzzerInjectionPoint(33);
    try { new v29(Array); } catch (e) {}
FuzzerInjectionPoint(34);
    let v31 = -0.0;
FuzzerInjectionPoint(35);
    v31--;
FuzzerInjectionPoint(36);
    v28[103] = v31;
FuzzerInjectionPoint(37);
    const v33 = v28[7];
FuzzerInjectionPoint(38);
    g = v33;
FuzzerInjectionPoint(39);
    g ?? g;
FuzzerInjectionPoint(40);
    const v36 = g ?? g;
FuzzerInjectionPoint(41);
    v36 ?? v36;
FuzzerInjectionPoint(42);
    g ?? g;
FuzzerInjectionPoint(43);
    switch (-4.0) {

        case v33:
FuzzerInjectionPoint(45);
            break;
FuzzerInjectionPoint(46);
    }
FuzzerInjectionPoint(47);
    return v33;
FuzzerInjectionPoint(48);
}
FuzzerInjectionPoint(49);
f25.e = f25;
FuzzerInjectionPoint(50);
const v39 = f25.length;
FuzzerInjectionPoint(51);
v39 !== v39;
FuzzerInjectionPoint(52);
let v41;
FuzzerInjectionPoint(53);
try { v41 = f25(); } catch (e) {}
FuzzerInjectionPoint(54);
v41 ?? v41;
FuzzerInjectionPoint(55);
v41 ?? v41;
FuzzerInjectionPoint(56);
const v44 = f25();
FuzzerInjectionPoint(57);
v44 ?? v44;
FuzzerInjectionPoint(58);
v44 ?? v44;
FuzzerInjectionPoint(59);
const v47 = v44 ?? v44;
FuzzerInjectionPoint(60);
const v48 = v47 ?? v47;
FuzzerInjectionPoint(61);
v48 ?? v48;
FuzzerInjectionPoint(62);
const v50 = f25(v9, v48);
FuzzerInjectionPoint(63);
v50 ?? v50;
FuzzerInjectionPoint(64);
%OptimizeMaglevOnNextCall(f25);
FuzzerInjectionPoint(65);
const v52 = f25();
FuzzerInjectionPoint(66);
v52 ?? v52;
FuzzerInjectionPoint(67);
const v54 = v52 ?? v52;
FuzzerInjectionPoint(68);
v54 ?? v54;