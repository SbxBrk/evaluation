
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int32Array(53930);
FuzzerInjectionPoint(2);
11 >>> 11;
FuzzerInjectionPoint(3);
new Int32Array(11, v2, 53930);
FuzzerInjectionPoint(4);
const v9 = new Uint32Array(10);
FuzzerInjectionPoint(5);
v9[8] = v9;
FuzzerInjectionPoint(6);
const t5 = "bigint";
FuzzerInjectionPoint(7);
t5[2] = "bigint";
FuzzerInjectionPoint(8);
try { ("5").isWellFormed("2", v2, Int32Array); } catch (e) {}
FuzzerInjectionPoint(9);
try { ("1073741825").trimEnd(); } catch (e) {}
FuzzerInjectionPoint(10);
2.2250738585072014e-308 % 2.2250738585072014e-308;
FuzzerInjectionPoint(11);
for (const v23 of "536870887") {
FuzzerInjectionPoint(12);
    try { ("async").small(); } catch (e) {}
FuzzerInjectionPoint(13);
    gc({ execution: "async", type: "minor" });
FuzzerInjectionPoint(14);
    class C31 {

        o(a33) {
FuzzerInjectionPoint(16);
            const t15 = "name";
FuzzerInjectionPoint(17);
            t15[this] **= a33;
FuzzerInjectionPoint(18);
        }

    }
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
const t20 = [Infinity,2.7332483312086726,8.368747529709364e+307];
FuzzerInjectionPoint(22);
delete t20[10];
FuzzerInjectionPoint(23);
function F37(a39, a40) {
FuzzerInjectionPoint(24);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(25);
    const v41 = a40.constructor;
FuzzerInjectionPoint(26);
    try { v41(v41); } catch (e) {}
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
function f43() {
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
class C44 {

}
FuzzerInjectionPoint(32);
try { new C44(); } catch (e) {}
FuzzerInjectionPoint(33);
[-1888240205,257];
FuzzerInjectionPoint(34);
function F48(a50, a51) {
FuzzerInjectionPoint(35);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(36);
}