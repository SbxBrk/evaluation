
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-Infinity,-3.0];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    function f4(a5) {
FuzzerInjectionPoint(4);
        const v6 = a5 ?? a5;
FuzzerInjectionPoint(5);
        v6 ?? v6;
FuzzerInjectionPoint(6);
        const v8 = a5 ?? a5;
FuzzerInjectionPoint(7);
        const v9 = a5 ?? a5;
FuzzerInjectionPoint(8);
        const v10 = v9 ?? v9;
FuzzerInjectionPoint(9);
        const v11 = v10 ?? v10;
FuzzerInjectionPoint(10);
        const v17 = {

            set a(a13) {
FuzzerInjectionPoint(12);
            },

            [-4294967295](a15) {
FuzzerInjectionPoint(14);
            },

            get b() {
FuzzerInjectionPoint(16);
                return this;
FuzzerInjectionPoint(17);
            },

        };
FuzzerInjectionPoint(19);
        v17.c = v17;
FuzzerInjectionPoint(20);
        v17.constructor = Symbol;
FuzzerInjectionPoint(21);
        function f18() {
FuzzerInjectionPoint(22);
            return a5;
FuzzerInjectionPoint(23);
        }
FuzzerInjectionPoint(24);
        function f19(a20) {
FuzzerInjectionPoint(25);
            return a20;
FuzzerInjectionPoint(26);
        }
FuzzerInjectionPoint(27);
        Object.defineProperty(v17, 65536, { enumerable: true, get: f18, set: f19 });
FuzzerInjectionPoint(28);
        v17.f = v17;
FuzzerInjectionPoint(29);
        class C21 {

        }
FuzzerInjectionPoint(31);
        function f22(a23) {
FuzzerInjectionPoint(32);
        }
FuzzerInjectionPoint(33);
        const v24 = f22.call;
FuzzerInjectionPoint(34);
        try { v24(Symbol, v24, f1, f4, -4294967295); } catch (e) {}
FuzzerInjectionPoint(35);
        const v26 = new C21();
FuzzerInjectionPoint(36);
        v26.propertyIsEnumerable(v8);
FuzzerInjectionPoint(37);
        const v28 = C21.toString();
FuzzerInjectionPoint(38);
        v28.replaceAll(v28, a5);
FuzzerInjectionPoint(39);
        try { v28.codePointAt(v0); } catch (e) {}
FuzzerInjectionPoint(40);
        const v31 = new C21();
FuzzerInjectionPoint(41);
        const v32 = v31.constructor;
FuzzerInjectionPoint(42);
        const v33 = new v32(v11, f22, v0, v32, v11);
FuzzerInjectionPoint(43);
        const t42 = v33.constructor;
FuzzerInjectionPoint(44);
        new t42();
FuzzerInjectionPoint(45);
        Map.toString(f18, v0, v24, f4);
FuzzerInjectionPoint(46);
        const v38 = new Map();
FuzzerInjectionPoint(47);
        v38.set(v6, v11);
FuzzerInjectionPoint(48);
        try { Map.fontsize(-4294967295, v0, v26); } catch (e) {}
FuzzerInjectionPoint(49);
        const v41 = new Map();
FuzzerInjectionPoint(50);
        v41.has(v9);
FuzzerInjectionPoint(51);
        return Symbol;
FuzzerInjectionPoint(52);
    }
FuzzerInjectionPoint(53);
    f4();
FuzzerInjectionPoint(54);
    f4();
FuzzerInjectionPoint(55);
    %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(56);
    f4();
FuzzerInjectionPoint(57);
    return Symbol;
FuzzerInjectionPoint(58);
}
FuzzerInjectionPoint(59);
f1();
FuzzerInjectionPoint(60);
f1();