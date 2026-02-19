
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(4);
        v2++;
FuzzerInjectionPoint(5);
        v2 & v2;
FuzzerInjectionPoint(6);
        const v5 = v1[v2];
FuzzerInjectionPoint(7);
        v5 * v5;
FuzzerInjectionPoint(8);
        const v7 = v5 != v5;
FuzzerInjectionPoint(9);
        v7 || v7;
FuzzerInjectionPoint(10);
        function F9() {
FuzzerInjectionPoint(11);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        new F9();
FuzzerInjectionPoint(14);
        function f12() {
FuzzerInjectionPoint(15);
            return v1;
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
        Symbol.for(Symbol);
FuzzerInjectionPoint(18);
        F9[Symbol] = f12;
FuzzerInjectionPoint(19);
        const v15 = new F9();
FuzzerInjectionPoint(20);
        Symbol.iterator = Symbol;
FuzzerInjectionPoint(21);
        Symbol.description;
FuzzerInjectionPoint(22);
        Symbol.for();
FuzzerInjectionPoint(23);
        v15[Symbol] = Symbol;
FuzzerInjectionPoint(24);
        class C18 {

            constructor(a20) {
FuzzerInjectionPoint(26);
                try { new F9(...a20, v15); } catch (e) {}
FuzzerInjectionPoint(27);
            }

        }
FuzzerInjectionPoint(29);
        try { C18(Symbol); } catch (e) {}
FuzzerInjectionPoint(30);
        const v23 = new C18(v15);
FuzzerInjectionPoint(31);
        const v24 = v23?.constructor;
FuzzerInjectionPoint(32);
        try { new v24(Symbol); } catch (e) {}
FuzzerInjectionPoint(33);
        new C18(v1);
FuzzerInjectionPoint(34);
        const v27 = new C18(F9);
FuzzerInjectionPoint(35);
        function f28(a29, a30) {
FuzzerInjectionPoint(36);
            const t35 = a29.constructor;
FuzzerInjectionPoint(37);
            new t35(f28);
FuzzerInjectionPoint(38);
            return {};
FuzzerInjectionPoint(39);
        }
FuzzerInjectionPoint(40);
        f28(v27);
FuzzerInjectionPoint(41);
        f28(F9, v27).a;
FuzzerInjectionPoint(42);
        f28(F9, F9).a;
FuzzerInjectionPoint(43);
        const v42 = new Uint8Array(16);
FuzzerInjectionPoint(44);
        v42.lastIndexOf(1968574021);
FuzzerInjectionPoint(45);
    }
FuzzerInjectionPoint(46);
    return f0;
FuzzerInjectionPoint(47);
}
FuzzerInjectionPoint(48);
f0();
FuzzerInjectionPoint(49);
f0();
FuzzerInjectionPoint(50);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(51);
f0();