
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3() {
FuzzerInjectionPoint(2);
    return 65535;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
let v4;
FuzzerInjectionPoint(5);
try { v4 = new f3(); } catch (e) {}
FuzzerInjectionPoint(6);
v4[v4] = 65535;
FuzzerInjectionPoint(7);
v4.length = 2147483648;
FuzzerInjectionPoint(8);
try { v4["every"](65535, "every", "every", "every"); } catch (e) {}
FuzzerInjectionPoint(9);
const v9 = /(?:ab)+ab\b\d\bcd/ug?.compile;
FuzzerInjectionPoint(10);
try { new v9(9007199254740992, 65535); } catch (e) {}
FuzzerInjectionPoint(11);
const v11 = /ab\b\d\bcda\bc/ugi;
FuzzerInjectionPoint(12);
/x\P{scx=Greek}/mud;
FuzzerInjectionPoint(13);
const v15 = new Int32Array(8);
FuzzerInjectionPoint(14);
const v16 = v15?.constructor;
FuzzerInjectionPoint(15);
try { new v16(v15, v11, 8); } catch (e) {}
FuzzerInjectionPoint(16);
Uint8Array.name;
FuzzerInjectionPoint(17);
new Uint8Array(4);
FuzzerInjectionPoint(18);
new Int32Array(333);
FuzzerInjectionPoint(19);
const v25 = [-2.2250738585072014e-308,Infinity,-919685.7410310679,-1.0,2.2250738585072014e-308,-1000000000000.0,1000000000.0,2.220446049250313e-16,1.2613734708118268e+308];
FuzzerInjectionPoint(20);
class C26 {

    n(a28, a29, a30, a31) {
FuzzerInjectionPoint(22);
        try { this.n(v25, v25, v25, f3); } catch (e) {}
FuzzerInjectionPoint(23);
        try { a29.pop(); } catch (e) {}
FuzzerInjectionPoint(24);
        a29.toLocaleString();
FuzzerInjectionPoint(25);
    }

}
FuzzerInjectionPoint(27);
const v35 = new C26();
FuzzerInjectionPoint(28);
v35.n(C26, v25);