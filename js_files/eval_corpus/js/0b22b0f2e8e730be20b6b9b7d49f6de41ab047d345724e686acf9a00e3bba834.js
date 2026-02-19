
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return -9223372036854775807;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
try { f1(); } catch (e) {}
FuzzerInjectionPoint(5);
const v4 = new Date();
FuzzerInjectionPoint(6);
try { v4.setTime(Date); } catch (e) {}
FuzzerInjectionPoint(7);
[2147483648,20992,-4,63831,-1948255109,6934];
FuzzerInjectionPoint(8);
[-6285,1811915728,-1895860551,6,-866557017,512,-520252740,409601741,-2147483647,-278426485];
FuzzerInjectionPoint(9);
[-6,-1078734620,52795,16,-4294967296,255,65536];
FuzzerInjectionPoint(10);
function f9() {
FuzzerInjectionPoint(11);
    return v4;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f9.length;
FuzzerInjectionPoint(14);
f9.name = f9;
FuzzerInjectionPoint(15);
/\P{Decimal_Number}/mdvy;
FuzzerInjectionPoint(16);
/Ga$abc+/vgy.unicodeSets;
FuzzerInjectionPoint(17);
/a?(ab|cde)\x014Ky4/mui;
FuzzerInjectionPoint(18);
9007199254740992n * 9007199254740992n;
FuzzerInjectionPoint(19);
const v18 = ("valueOf")?.trimLeft;
FuzzerInjectionPoint(20);
try { new v18(); } catch (e) {}
FuzzerInjectionPoint(21);
2.220446049250313e-16 - 2.220446049250313e-16;
FuzzerInjectionPoint(22);
let v22 = 2.220446049250313e-16 * 2.220446049250313e-16;
FuzzerInjectionPoint(23);
v22++;
FuzzerInjectionPoint(24);
class C24 {

    static [2.220446049250313e-16];

}
FuzzerInjectionPoint(27);
let v26;
FuzzerInjectionPoint(28);
try { v26 = ("bigint").toLowerCase(); } catch (e) {}
FuzzerInjectionPoint(29);
v26[3] = v26;
FuzzerInjectionPoint(30);
const v27 = ("bigint").trimEnd;
FuzzerInjectionPoint(31);
try { v27.bind(-9223372036854775807); } catch (e) {}
FuzzerInjectionPoint(32);
v27.length = v27;
FuzzerInjectionPoint(33);
let v29;
FuzzerInjectionPoint(34);
try { v29 = new v27(); } catch (e) {}
FuzzerInjectionPoint(35);
v29 ?? v29;