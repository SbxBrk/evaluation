
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /ZGab\b\d\bcd/usgy;
FuzzerInjectionPoint(2);
let v3 = -4294967295;
FuzzerInjectionPoint(3);
const v4 = v3--;
FuzzerInjectionPoint(4);
function f5(a6) {
FuzzerInjectionPoint(5);
    const v7 = a6 ?? a6;
FuzzerInjectionPoint(6);
    const v13 = {

        set a(a9) {
FuzzerInjectionPoint(8);
        },

        [v3](a11) {
FuzzerInjectionPoint(10);
        },

        get b() {
FuzzerInjectionPoint(12);
            return v4;
FuzzerInjectionPoint(13);
        },

    };
FuzzerInjectionPoint(15);
    v13.constructor = Symbol;
FuzzerInjectionPoint(16);
    function f14() {
FuzzerInjectionPoint(17);
        return Symbol;
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    function f15(a16) {
FuzzerInjectionPoint(20);
        return a16;
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    Object.defineProperty(v13, 65536, { enumerable: true, get: f14, set: f15 });
FuzzerInjectionPoint(23);
    v13.f = v13;
FuzzerInjectionPoint(24);
    class C17 {

        static {
FuzzerInjectionPoint(26);
            let v19;
FuzzerInjectionPoint(27);
            try { v19 = new this(); } catch (e) {}
FuzzerInjectionPoint(28);
            const v20 = v19?.constructor;
FuzzerInjectionPoint(29);
            try { new v20(); } catch (e) {}
FuzzerInjectionPoint(30);
            let v22;
FuzzerInjectionPoint(31);
            try { v22 = new this(); } catch (e) {}
FuzzerInjectionPoint(32);
            try { v22.toLocaleString(); } catch (e) {}
FuzzerInjectionPoint(33);
            function f24() {
FuzzerInjectionPoint(34);
            }
FuzzerInjectionPoint(35);
            function f25(a26) {
FuzzerInjectionPoint(36);
            }
FuzzerInjectionPoint(37);
            const v27 = f25?.call;
FuzzerInjectionPoint(38);
            try { v27(f15); } catch (e) {}
FuzzerInjectionPoint(39);
            let v29;
FuzzerInjectionPoint(40);
            try { v29 = f25.bind(Int8Array); } catch (e) {}
FuzzerInjectionPoint(41);
            try { v29(); } catch (e) {}
FuzzerInjectionPoint(42);
            Object.defineProperty(this, -2, { enumerable: true, get: f24, set: f25 });
FuzzerInjectionPoint(43);
        }

    }
FuzzerInjectionPoint(45);
    try { C17.toString(v7, C17, Symbol, f14, Int8Array); } catch (e) {}
FuzzerInjectionPoint(46);
    let v32;
FuzzerInjectionPoint(47);
    try { v32 = new C17(); } catch (e) {}
FuzzerInjectionPoint(48);
    Map.h = Map;
FuzzerInjectionPoint(49);
    let v34;
FuzzerInjectionPoint(50);
    try { v34 = Map.fontsize(v32); } catch (e) {}
FuzzerInjectionPoint(51);
    try { Map.sub(v34, C17, v34, v34, v4); } catch (e) {}
FuzzerInjectionPoint(52);
    const v36 = new Map();
FuzzerInjectionPoint(53);
    v36.has(v7);
FuzzerInjectionPoint(54);
    const v38 = v36.set();
FuzzerInjectionPoint(55);
    try { v38.has(v0); } catch (e) {}
FuzzerInjectionPoint(56);
    return v4;
FuzzerInjectionPoint(57);
}
FuzzerInjectionPoint(58);
f5();
FuzzerInjectionPoint(59);
f5(v0);
FuzzerInjectionPoint(60);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(61);
f5(v3);