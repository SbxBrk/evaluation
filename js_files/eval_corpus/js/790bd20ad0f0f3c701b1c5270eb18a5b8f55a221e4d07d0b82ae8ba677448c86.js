
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f5() {
FuzzerInjectionPoint(4);
        return f5;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    class C6 {

        constructor(a8, a9, a10, a11) {
FuzzerInjectionPoint(8);
            let v7 = this;
FuzzerInjectionPoint(9);
            const v12 = v7.constructor;
FuzzerInjectionPoint(10);
            try { new v12(); } catch (e) {}
FuzzerInjectionPoint(11);
            v7.constructor = f5;
FuzzerInjectionPoint(12);
            const v16 = new Date();
FuzzerInjectionPoint(13);
            v16.toJSON.bind(Uint32Array);
FuzzerInjectionPoint(14);
            const v19 = v7.constructor;
FuzzerInjectionPoint(15);
            let v20;
FuzzerInjectionPoint(16);
            try { v20 = new v19(); } catch (e) {}
FuzzerInjectionPoint(17);
            function f21() {
FuzzerInjectionPoint(18);
                /\P{gc=Decimal_Number}abc|def|ghixabc?/mvsy;
FuzzerInjectionPoint(19);
                return C6;
FuzzerInjectionPoint(20);
            }

            v7--;
FuzzerInjectionPoint(22);
            v20.constructor;

        }

    }
FuzzerInjectionPoint(25);
    new C6();
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
new F0();