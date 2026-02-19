
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int32Array(127);
FuzzerInjectionPoint(2);
const v8 = new Int8Array(187);
FuzzerInjectionPoint(3);
new Float64Array(4096);
FuzzerInjectionPoint(4);
const v12 = [Float64Array];
FuzzerInjectionPoint(5);
[[v8,127,Int8Array,127],v12];
FuzzerInjectionPoint(6);
[];
FuzzerInjectionPoint(7);
1763938860 / 1763938860;
FuzzerInjectionPoint(8);
let v22 = 16;
FuzzerInjectionPoint(9);
v22--;
FuzzerInjectionPoint(10);
-1.0437230635539939e+308 - -1.0437230635539939e+308;
FuzzerInjectionPoint(11);
1.0 * 1.0;
FuzzerInjectionPoint(12);
const v29 = [2147483648,-227290375,8];
FuzzerInjectionPoint(13);
const v30 = [9880,-2147483649,9007199254740992,-1902007260,1162018240,-1723982914,-10468,13,2,-9223372036854775808];
FuzzerInjectionPoint(14);
function F31(a33, a34) {
FuzzerInjectionPoint(15);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(16);
    function f35(a36) {
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    class C37 extends f35 {

    }
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
const v38 = new F31(v30, -1452279533);
FuzzerInjectionPoint(22);
const v39 = new F31(v29, v38, v22, 1.0, -1452279533);
FuzzerInjectionPoint(23);
Symbol.toStringTag;
FuzzerInjectionPoint(24);
const v43 = this.console;
FuzzerInjectionPoint(25);
try { v43.profileEnd(); } catch (e) {}
FuzzerInjectionPoint(26);
const v45 = v43.context(v39);
FuzzerInjectionPoint(27);
try { v45.profile(v45); } catch (e) {}