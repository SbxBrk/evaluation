
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    constructor(a5, a6) {
FuzzerInjectionPoint(3);
        a5 >> a5;
FuzzerInjectionPoint(4);
        a5 >>> a5;
FuzzerInjectionPoint(5);
        a6 - a6;
FuzzerInjectionPoint(6);
        const v13 = super.a;
FuzzerInjectionPoint(7);
        v13 ?? v13;
FuzzerInjectionPoint(8);
    }

    e;

    static #h = "jfi";

    static #b = -385918.6863764239;

    static [-385918.6863764239] = "jfi";

    static set f(a16) {
FuzzerInjectionPoint(14);
        function f17(a18, a19, a20) {
FuzzerInjectionPoint(15);
            return { __proto__: this, ...a19 };
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
        f17("jfi", 65536, 65536);
FuzzerInjectionPoint(18);
        f17(this, a16, a16);
FuzzerInjectionPoint(19);
    }

}
FuzzerInjectionPoint(21);
try { new C3(-385918.6863764239, C3); } catch (e) {}
FuzzerInjectionPoint(22);
let v25 = C3.length;
FuzzerInjectionPoint(23);
v25--;
FuzzerInjectionPoint(24);
new C3(-385918.6863764239, "jfi");
FuzzerInjectionPoint(25);
const t24 = -385918.6863764239;
FuzzerInjectionPoint(26);
t24.e = -385918.6863764239;
FuzzerInjectionPoint(27);
(65536)[4];
FuzzerInjectionPoint(28);
let v29 = -40827;
FuzzerInjectionPoint(29);
v29--;
FuzzerInjectionPoint(30);
let v31 = 1000000.0;
FuzzerInjectionPoint(31);
v31++;
FuzzerInjectionPoint(32);
function f33() {
FuzzerInjectionPoint(33);
    const v34 = [536870912,4];
FuzzerInjectionPoint(34);
    let v35;
FuzzerInjectionPoint(35);
    try { v35 = v34.flat(); } catch (e) {}
FuzzerInjectionPoint(36);
    v35[1];
FuzzerInjectionPoint(37);
    const v38 = 0 !== 0;
FuzzerInjectionPoint(38);
    const v39 = v38 || v38;
FuzzerInjectionPoint(39);
    v39 && v39;
FuzzerInjectionPoint(40);
    for (let v41 = 0; v41 < 5; v41++) {
FuzzerInjectionPoint(41);
        v41 >> v41;
FuzzerInjectionPoint(42);
        const v43 = v41 % v41;
FuzzerInjectionPoint(43);
        v43 & v43;
FuzzerInjectionPoint(44);
        v41 !== v41;
FuzzerInjectionPoint(45);
    }
FuzzerInjectionPoint(46);
    return f33;
FuzzerInjectionPoint(47);
}
FuzzerInjectionPoint(48);
const v46 = f33();
FuzzerInjectionPoint(49);
try { v46(); } catch (e) {}
FuzzerInjectionPoint(50);
%OptimizeMaglevOnNextCall(f33);
FuzzerInjectionPoint(51);
f33();