
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v2 = -4294967295;
FuzzerInjectionPoint(2);
v2--;
FuzzerInjectionPoint(3);
function f4(a5) {
FuzzerInjectionPoint(4);
    a5 ?? a5;
FuzzerInjectionPoint(5);
    const v7 = a5 ?? a5;
FuzzerInjectionPoint(6);
    v7 ?? v7;
FuzzerInjectionPoint(7);
    const v14 = {

        set a(a10) {
FuzzerInjectionPoint(9);
        },

        [v2](a12) {
FuzzerInjectionPoint(11);
        },

        get b() {
FuzzerInjectionPoint(13);
            return this;
FuzzerInjectionPoint(14);
        },

    };
FuzzerInjectionPoint(16);
    v14.constructor = Symbol;
FuzzerInjectionPoint(17);
    function f15() {
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    function f16(a17) {
FuzzerInjectionPoint(20);
        return Symbol;
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    Object.defineProperty(v14, 65536, { enumerable: true, get: f15, set: f16 });
FuzzerInjectionPoint(23);
    v14.f = v14;
FuzzerInjectionPoint(24);
    class C18 {

        static {
FuzzerInjectionPoint(26);
            try { new this(); } catch (e) {}
FuzzerInjectionPoint(27);
            try { new this(); } catch (e) {}
FuzzerInjectionPoint(28);
            function f22() {
FuzzerInjectionPoint(29);
                return f22;
FuzzerInjectionPoint(30);
            }
FuzzerInjectionPoint(31);
            function f23(a24) {
FuzzerInjectionPoint(32);
                return C18;
FuzzerInjectionPoint(33);
            }
FuzzerInjectionPoint(34);
            const v25 = f23?.call;
FuzzerInjectionPoint(35);
            try { v25(f16); } catch (e) {}
FuzzerInjectionPoint(36);
            let v27;
FuzzerInjectionPoint(37);
            try { v27 = f23.bind(Int8Array); } catch (e) {}
FuzzerInjectionPoint(38);
            try { v27(); } catch (e) {}
FuzzerInjectionPoint(39);
            Object.defineProperty(this, -2, { enumerable: true, get: f22, set: f23 });
FuzzerInjectionPoint(40);
        }

    }
FuzzerInjectionPoint(42);
    try { C18.toString(); } catch (e) {}
FuzzerInjectionPoint(43);
    let v30;
FuzzerInjectionPoint(44);
    try { v30 = new C18(); } catch (e) {}
FuzzerInjectionPoint(45);
    try { Map.fontsize(v30); } catch (e) {}
FuzzerInjectionPoint(46);
    try { Map.sub(); } catch (e) {}
FuzzerInjectionPoint(47);
    const v34 = new Map();
FuzzerInjectionPoint(48);
    v34.has(v7);
FuzzerInjectionPoint(49);
    v34.set().values();
FuzzerInjectionPoint(50);
}
FuzzerInjectionPoint(51);
f4();
FuzzerInjectionPoint(52);
f4();
FuzzerInjectionPoint(53);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(54);
f4();