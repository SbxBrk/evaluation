
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    class C3 {

        constructor(a5, a6) {
FuzzerInjectionPoint(5);
            class C8 {

                o(a10) {
FuzzerInjectionPoint(7);
                    function f11() {
FuzzerInjectionPoint(8);
                        return a10;
FuzzerInjectionPoint(9);
                    }
FuzzerInjectionPoint(10);
                    Object.defineProperty(this, Symbol.toPrimitive, { value: f11 });
FuzzerInjectionPoint(11);
                    const t10 = "name";
FuzzerInjectionPoint(12);
                    t10[this] **= a10;
FuzzerInjectionPoint(13);
                }

            }
FuzzerInjectionPoint(15);
            const v14 = new C8();
FuzzerInjectionPoint(16);
            try { v14.o(a5); } catch (e) {}
FuzzerInjectionPoint(17);
        }

    }
FuzzerInjectionPoint(19);
    new C3(1073741824);
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
new F0();
FuzzerInjectionPoint(22);
new F0();