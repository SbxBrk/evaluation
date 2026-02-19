
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -727088.9941507335;
FuzzerInjectionPoint(2);
const v1 = v0--;
FuzzerInjectionPoint(3);
function F2(a4, a5, a6) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    function f7() {
FuzzerInjectionPoint(6);
        return a6;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    class C8 {

        constructor(a10, a11, a12, a13) {
FuzzerInjectionPoint(10);
            a11?.[v0];
FuzzerInjectionPoint(11);
            try {
FuzzerInjectionPoint(12);
            } catch(e15) {
FuzzerInjectionPoint(13);
            }
FuzzerInjectionPoint(14);
            const v16 = this.constructor;
FuzzerInjectionPoint(15);
            try { new v16(); } catch (e) {}
FuzzerInjectionPoint(16);
            this.constructor = f7;
FuzzerInjectionPoint(17);
            const v18 = this.constructor;
FuzzerInjectionPoint(18);
            let v19;
FuzzerInjectionPoint(19);
            try { v19 = new v18(); } catch (e) {}
FuzzerInjectionPoint(20);
            function f20() {
FuzzerInjectionPoint(21);
                /\P{gc=Decimal_Number}abc|def|ghixabc?/mvsy;
FuzzerInjectionPoint(22);
                return v1;
FuzzerInjectionPoint(23);
            }
FuzzerInjectionPoint(24);
            v19.length;
FuzzerInjectionPoint(25);
        }

    }
FuzzerInjectionPoint(27);
    new C8();
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
new F2();