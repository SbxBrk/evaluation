
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new WeakMap();
FuzzerInjectionPoint(2);
for (let v4 = 0; v4 < 25; v4++) {
FuzzerInjectionPoint(3);
    class C7 extends Date {

        constructor(a9, a10) {
FuzzerInjectionPoint(5);
            super();
FuzzerInjectionPoint(6);
            let v11;
FuzzerInjectionPoint(7);
            try { v11 = a9(-12, a10, -12); } catch (e) {}
FuzzerInjectionPoint(8);
            v11 ?? v11;
FuzzerInjectionPoint(9);
            const v13 = [-484650.3532841231,-Infinity,-451754.58086045575,-4.0,-9.547215675110424e+307,-1000000.0,Infinity];
FuzzerInjectionPoint(10);
            try { v13.reduce(a9); } catch (e) {}
FuzzerInjectionPoint(11);
        }

    }
FuzzerInjectionPoint(13);
    try { new C7(Date); } catch (e) {}
FuzzerInjectionPoint(14);
    const v16 = new C7();
FuzzerInjectionPoint(15);
    v16.getHours();
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
64n / 64n;
FuzzerInjectionPoint(18);
let v21 = -22830n;
FuzzerInjectionPoint(19);
v21--;
FuzzerInjectionPoint(20);
-(-4096n);
FuzzerInjectionPoint(21);
function F25(a27, a28, a29) {
FuzzerInjectionPoint(22);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(23);
    this.b = this;
FuzzerInjectionPoint(24);
    const v30 = this?.__lookupSetter__;
FuzzerInjectionPoint(25);
    try { new v30(64n); } catch (e) {}
FuzzerInjectionPoint(26);
    try { a29.call(WeakMap); } catch (e) {}
FuzzerInjectionPoint(27);
    this.b = v1;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
new F25("sticky", -4096n, WeakMap);
FuzzerInjectionPoint(30);
new F25("sticky", -4096n, 64n);
FuzzerInjectionPoint(31);
new F25("eNh", v21, F25);
FuzzerInjectionPoint(32);
const v39 = [];
FuzzerInjectionPoint(33);
try { Float64Array(-1000000000.0, "sticky", F25); } catch (e) {}
FuzzerInjectionPoint(34);
let v43;
FuzzerInjectionPoint(35);
try { v43 = JSON.parse(v39, Float64Array); } catch (e) {}
FuzzerInjectionPoint(36);
v43 ?? v43;