
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = -4294967295;
FuzzerInjectionPoint(2);
v1++;
FuzzerInjectionPoint(3);
function f3(a4) {
FuzzerInjectionPoint(4);
    a4 ?? a4;
FuzzerInjectionPoint(5);
    a4 ?? a4;
FuzzerInjectionPoint(6);
    const v7 = a4 ?? a4;
FuzzerInjectionPoint(7);
    const v16 = {

        set a(a9) {
FuzzerInjectionPoint(9);
        },

        toString(a11, a12) {
FuzzerInjectionPoint(11);
            this.d = this;
FuzzerInjectionPoint(12);
        },

        [v1](a14) {
FuzzerInjectionPoint(14);
        },

        get b() {
FuzzerInjectionPoint(16);
        },

    };
FuzzerInjectionPoint(18);
    try { v16.toString(a4, v7); } catch (e) {}
FuzzerInjectionPoint(19);
    function f18() {
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    function f19(a20) {
FuzzerInjectionPoint(22);
        f19.length = f19;
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    Object.defineProperty(v16, 65536, { enumerable: true, get: f18, set: f19 });
FuzzerInjectionPoint(25);
    v16.f = v16;
FuzzerInjectionPoint(26);
    class C21 {

        static {
FuzzerInjectionPoint(28);
            function f23() {
FuzzerInjectionPoint(29);
                return f23;
FuzzerInjectionPoint(30);
            }
FuzzerInjectionPoint(31);
            function f24(a25) {
FuzzerInjectionPoint(32);
            }
FuzzerInjectionPoint(33);
            Object.defineProperty(this, -2, { enumerable: true, get: f23, set: f24 });
FuzzerInjectionPoint(34);
        }

    }
FuzzerInjectionPoint(36);
    try { new C21(); } catch (e) {}
FuzzerInjectionPoint(37);
    let v27;
FuzzerInjectionPoint(38);
    try { v27 = new C21(); } catch (e) {}
FuzzerInjectionPoint(39);
    try { v27.constructor(); } catch (e) {}
FuzzerInjectionPoint(40);
    const v29 = v27?.constructor;
FuzzerInjectionPoint(41);
    const v30 = v29?.constructor;
FuzzerInjectionPoint(42);
    try { new v30(); } catch (e) {}
FuzzerInjectionPoint(43);
    let v32;
FuzzerInjectionPoint(44);
    try { v32 = new v29(); } catch (e) {}
FuzzerInjectionPoint(45);
    const v33 = v32?.constructor;
FuzzerInjectionPoint(46);
    try { v33(); } catch (e) {}
FuzzerInjectionPoint(47);
    v16[65536] = v16;
FuzzerInjectionPoint(48);
    const v35 = Map.name;
FuzzerInjectionPoint(49);
    try { v35.fixed(); } catch (e) {}
FuzzerInjectionPoint(50);
    const v37 = new Map();
FuzzerInjectionPoint(51);
    let v38;
FuzzerInjectionPoint(52);
    try { v38 = v37.set(f3); } catch (e) {}
FuzzerInjectionPoint(53);
    try { v38.set(); } catch (e) {}
FuzzerInjectionPoint(54);
    let v40;
FuzzerInjectionPoint(55);
    try { v40 = v38.set(v38, v38); } catch (e) {}
FuzzerInjectionPoint(56);
    v40.g = v40;
FuzzerInjectionPoint(57);
}
FuzzerInjectionPoint(58);
f3();
FuzzerInjectionPoint(59);
f3();
FuzzerInjectionPoint(60);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(61);
f3();